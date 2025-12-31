import { db } from '../db.js';

const getAll = () => {
  const stmt = db.prepare('SELECT * FROM members');
  return stmt.all();
};

const getById = (id) => {
  const stmt = db.prepare('SELECT * FROM members WHERE id = ?');
  return stmt.get(parseInt(id));
};

const create = (memberData) => {
  const stmt = db.prepare(`
    INSERT INTO members (name, email, membershipDate, membershipType)
    VALUES (?, ?, ?, ?)
  `);
  
  const membershipDate = new Date().toISOString().split('T')[0];
  
  const result = stmt.run(
    memberData.name,
    memberData.email,
    membershipDate,
    memberData.membershipType
  );
  
  return getById(result.lastInsertRowid);
};

const update = (id, memberData) => {
  const existing = getById(id);
  if (!existing) {
    return null;
  }
  
  const updates = [];
  const values = [];
  
  if (memberData.name !== undefined) {
    updates.push('name = ?');
    values.push(memberData.name);
  }
  if (memberData.email !== undefined) {
    updates.push('email = ?');
    values.push(memberData.email);
  }
  if (memberData.membershipType !== undefined) {
    updates.push('membershipType = ?');
    values.push(memberData.membershipType);
  }
  
  if (updates.length === 0) {
    return existing;
  }
  
  values.push(parseInt(id));
  
  const stmt = db.prepare(`
    UPDATE members SET ${updates.join(', ')} WHERE id = ?
  `);
  
  stmt.run(...values);
  return getById(id);
};

const remove = (id) => {
  const stmt = db.prepare('DELETE FROM members WHERE id = ?');
  const result = stmt.run(parseInt(id));
  return result.changes > 0;
};

const count = () => {
  const stmt = db.prepare('SELECT COUNT(*) as count FROM members');
  const result = stmt.get();
  return result.count;
};

export { getAll, getById, create, update, remove, count };

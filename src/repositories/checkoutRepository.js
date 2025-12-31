import { db } from '../db.js';

const getAll = () => {
  const stmt = db.prepare('SELECT * FROM checkouts');
  return stmt.all();
};

const count = () => {
  const stmt = db.prepare('SELECT COUNT(*) as count FROM checkouts');
  const result = stmt.get();
  return result.count;
};

export { getAll, count };

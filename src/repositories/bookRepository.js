import { db } from '../db.js';

const getAll = () => {
  const stmt = db.prepare('SELECT * FROM books');
  const books = stmt.all();
  return books.map(book => ({
    ...book,
    available: Boolean(book.available)
  }));
};

const getById = (id) => {
  const stmt = db.prepare('SELECT * FROM books WHERE id = ?');
  const book = stmt.get(parseInt(id));
  if (book) {
    return {
      ...book,
      available: Boolean(book.available)
    };
  }
  return null;
};

const create = (bookData) => {
  const stmt = db.prepare(`
    INSERT INTO books (title, author, isbn, publishedYear, genre, available)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  
  const result = stmt.run(
    bookData.title,
    bookData.author,
    bookData.isbn,
    bookData.publishedYear,
    bookData.genre,
    1 // available defaults to true
  );
  
  return getById(result.lastInsertRowid);
};

const update = (id, bookData) => {
  const existing = getById(id);
  if (!existing) {
    return null;
  }
  
  const updates = [];
  const values = [];
  
  if (bookData.title !== undefined) {
    updates.push('title = ?');
    values.push(bookData.title);
  }
  if (bookData.author !== undefined) {
    updates.push('author = ?');
    values.push(bookData.author);
  }
  if (bookData.isbn !== undefined) {
    updates.push('isbn = ?');
    values.push(bookData.isbn);
  }
  if (bookData.publishedYear !== undefined) {
    updates.push('publishedYear = ?');
    values.push(bookData.publishedYear);
  }
  if (bookData.genre !== undefined) {
    updates.push('genre = ?');
    values.push(bookData.genre);
  }
  if (bookData.available !== undefined) {
    updates.push('available = ?');
    values.push(bookData.available ? 1 : 0);
  }
  
  if (updates.length === 0) {
    return existing;
  }
  
  values.push(parseInt(id));
  
  const stmt = db.prepare(`
    UPDATE books SET ${updates.join(', ')} WHERE id = ?
  `);
  
  stmt.run(...values);
  return getById(id);
};

const remove = (id) => {
  const stmt = db.prepare('DELETE FROM books WHERE id = ?');
  const result = stmt.run(parseInt(id));
  return result.changes > 0;
};

const count = () => {
  const stmt = db.prepare('SELECT COUNT(*) as count FROM books');
  const result = stmt.get();
  return result.count;
};

export { getAll, getById, create, update, remove, count };

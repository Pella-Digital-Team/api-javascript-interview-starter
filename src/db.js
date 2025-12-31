import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('library.db');

// Initialize database tables
const initDb = () => {
  db.exec(`
    CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      isbn TEXT NOT NULL,
      publishedYear INTEGER NOT NULL,
      genre TEXT NOT NULL,
      available INTEGER NOT NULL DEFAULT 1
    )
  `);

  // Create members table
  db.exec(`
    CREATE TABLE IF NOT EXISTS members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      membershipDate TEXT NOT NULL,
      membershipType TEXT NOT NULL
    )
  `);

  // Create checkouts table
  db.exec(`
    CREATE TABLE IF NOT EXISTS checkouts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      bookId INTEGER NOT NULL,
      memberId INTEGER NOT NULL,
      checkoutDate TEXT NOT NULL,
      FOREIGN KEY (bookId) REFERENCES books(id),
      FOREIGN KEY (memberId) REFERENCES members(id)
    )
  `);

  // Seed initial data if tables are empty
  const bookCount = db.prepare('SELECT COUNT(*) as count FROM books').get();
  
  if (bookCount.count === 0) {
    const insertBook = db.prepare(`
      INSERT INTO books (title, author, isbn, publishedYear, genre, available)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const books = [
      ['The Great Gatsby', 'F. Scott Fitzgerald', '978-0-7432-7356-5', 1925, 'Classic Fiction', 1],
      ['To Kill a Mockingbird', 'Harper Lee', '978-0-06-112008-4', 1960, 'Classic Fiction', 1],
      ['1984', 'George Orwell', '978-0-452-28423-4', 1949, 'Dystopian Fiction', 0],
      ['Pride and Prejudice', 'Jane Austen', '978-0-14-143951-8', 1813, 'Romance', 1],
      ['The Catcher in the Rye', 'J.D. Salinger', '978-0-316-76948-0', 1951, 'Coming-of-age Fiction', 1],
      ['The Hobbit', 'J.R.R. Tolkien', '978-0-547-92822-7', 1937, 'Fantasy', 0],
      ['Harry Potter and the Sorcerer\'s Stone', 'J.K. Rowling', '978-0-590-35340-3', 1997, 'Fantasy', 1],
      ['The Da Vinci Code', 'Dan Brown', '978-0-307-47467-1', 2003, 'Mystery', 1],
      ['The Alchemist', 'Paulo Coelho', '978-0-06-112241-5', 1988, 'Adventure', 1],
      ['Brave New World', 'Aldous Huxley', '978-0-06-085052-4', 1932, 'Dystopian Fiction', 0]
    ];

    books.forEach(book => insertBook.run(...book));
  }

  const memberCount = db.prepare('SELECT COUNT(*) as count FROM members').get();
  
  if (memberCount.count === 0) {
    const insertMember = db.prepare(`
      INSERT INTO members (name, email, membershipDate, membershipType)
      VALUES (?, ?, ?, ?)
    `);

    const members = [
      ['Alice Johnson', 'alice.johnson@email.com', '2024-01-15', 'Premium'],
      ['Bob Martinez', 'bob.martinez@email.com', '2024-03-22', 'Standard'],
      ['Carol Davis', 'carol.davis@email.com', '2023-11-10', 'Premium'],
      ['David Chen', 'david.chen@email.com', '2024-06-05', 'Standard'],
      ['Emma Wilson', 'emma.wilson@email.com', '2024-08-30', 'Basic']
    ];

    members.forEach(member => insertMember.run(...member));
  }

  const checkoutCount = db.prepare('SELECT COUNT(*) as count FROM checkouts').get();
  
  if (checkoutCount.count === 0) {
    const insertCheckout = db.prepare(`
      INSERT INTO checkouts (bookId, memberId, checkoutDate)
      VALUES (?, ?, ?)
    `);

    const checkouts = [
      [3, 1, '2024-12-15'],
      [6, 2, '2024-12-20'],
      [10, 3, '2024-12-28']
    ];

    checkouts.forEach(checkout => insertCheckout.run(...checkout));
  }
};

export { db, initDb };

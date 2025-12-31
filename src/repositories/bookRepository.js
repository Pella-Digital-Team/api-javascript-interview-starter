const books = [
  {
    id: 1,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    isbn: '978-0-7432-7356-5',
    publishedYear: 1925,
    genre: 'Classic Fiction',
    available: true
  },
  {
    id: 2,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    isbn: '978-0-06-112008-4',
    publishedYear: 1960,
    genre: 'Classic Fiction',
    available: true
  },
  {
    id: 3,
    title: '1984',
    author: 'George Orwell',
    isbn: '978-0-452-28423-4',
    publishedYear: 1949,
    genre: 'Dystopian Fiction',
    available: false
  },
  {
    id: 4,
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    isbn: '978-0-14-143951-8',
    publishedYear: 1813,
    genre: 'Romance',
    available: true
  },
  {
    id: 5,
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    isbn: '978-0-316-76948-0',
    publishedYear: 1951,
    genre: 'Coming-of-age Fiction',
    available: true
  },
  {
    id: 6,
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    isbn: '978-0-547-92822-7',
    publishedYear: 1937,
    genre: 'Fantasy',
    available: false
  },
  {
    id: 7,
    title: 'Harry Potter and the Sorcerer\'s Stone',
    author: 'J.K. Rowling',
    isbn: '978-0-590-35340-3',
    publishedYear: 1997,
    genre: 'Fantasy',
    available: true
  },
  {
    id: 8,
    title: 'The Da Vinci Code',
    author: 'Dan Brown',
    isbn: '978-0-307-47467-1',
    publishedYear: 2003,
    genre: 'Mystery',
    available: true
  },
  {
    id: 9,
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    isbn: '978-0-06-112241-5',
    publishedYear: 1988,
    genre: 'Adventure',
    available: true
  },
  {
    id: 10,
    title: 'Brave New World',
    author: 'Aldous Huxley',
    isbn: '978-0-06-085052-4',
    publishedYear: 1932,
    genre: 'Dystopian Fiction',
    available: false
  }
];

const getAll = () => {
  return books;
};

const getById = (id) => {
  return books.find(b => b.id === parseInt(id));
};

const create = (bookData) => {
  const newBook = {
    id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
    ...bookData,
    available: true
  };
  books.push(newBook);
  return newBook;
};

const update = (id, bookData) => {
  const bookIndex = books.findIndex(b => b.id === parseInt(id));
  
  if (bookIndex === -1) {
    return null;
  }
  
  books[bookIndex] = {
    ...books[bookIndex],
    ...bookData
  };
  
  return books[bookIndex];
};

const remove = (id) => {
  const bookIndex = books.findIndex(b => b.id === parseInt(id));
  
  if (bookIndex === -1) {
    return false;
  }
  
  books.splice(bookIndex, 1);
  return true;
};

const count = () => {
  return books.length;
};

export { getAll, getById, create, update, remove, count };

import { getAll, getById, create, update, remove, count } from '../repositories/bookRepository.js';

const getAllBooks = (req, res) => {
  const books = getAll();
  res.json({
    books,
    total: count()
  });
};

const getBookById = (req, res) => {
  const { id } = req.params;
  const book = getById(id);
  
  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }
  
  res.json(book);
};

const createBook = (req, res) => {
  const { title, author, isbn, publishedYear, genre } = req.body;
  
  const bookData = {
    title,
    author,
    isbn,
    publishedYear: publishedYear || new Date().getFullYear(),
    genre: genre || 'General'
  };
  
  const newBook = create(bookData);
  
  res.status(201).json({
    message: 'Book created successfully',
    book: newBook
  });
};

const updateBook = (req, res) => {
  const { id } = req.params;
  const { title, author, isbn, publishedYear, genre, available } = req.body;
  
  const updateData = {
    ...(title && { title }),
    ...(author && { author }),
    ...(isbn && { isbn }),
    ...(publishedYear && { publishedYear }),
    ...(genre && { genre }),
    ...(available !== undefined && { available })
  };
  
  const updatedBook = update(id, updateData);
  
  if (!updatedBook) {
    return res.status(404).json({ error: 'Book not found' });
  }
  
  res.json({
    message: 'Book updated successfully',
    book: updatedBook
  });
};

const deleteBook = (req, res) => {
  const { id } = req.params;
  
  const deleted = remove(id);
  
  if (!deleted) {
    return res.status(404).json({ error: 'Book not found' });
  }
  
  res.json({
    message: 'Book deleted successfully'
  });
};

export { getAllBooks, getBookById, createBook, updateBook, deleteBook };

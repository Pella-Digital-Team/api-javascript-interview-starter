import express from 'express';
import memberRoutes from './memberRoutes.js';
import bookRoutes from './bookRoutes.js';
import checkoutRoutes from './checkoutRoutes.js';

const router = express.Router();

// Routes
router.use(memberRoutes);
router.use(bookRoutes);
router.use(checkoutRoutes);

router.get('/', (req, res) => {
  res.json({
    message: 'Library API',
    version: '1.0.0',
    endpoints: {
      members: {
        'GET /api/members': 'Get all members',
        'GET /api/members/:id': 'Get member by ID',
        'POST /api/members': 'Create new member',
        'PUT /api/members/:id': 'Update member',
        'DELETE /api/members/:id': 'Delete member'
      },
      books: {
        'GET /api/books': 'Get all books',
        'GET /api/books/:id': 'Get book by ID',
        'POST /api/books': 'Create new book',
        'PUT /api/books/:id': 'Update book',
        'DELETE /api/books/:id': 'Delete book'
      },
      checkouts: {
        'GET /api/checkouts': 'Get all checked out books with member details'
      }
    }
  });
});

export default router;

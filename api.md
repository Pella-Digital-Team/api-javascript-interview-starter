# Library Management API

A RESTful API for managing a library system with members and books, built with Express.js.

## Structure

```
├── server.js                    # Entry point
├── app.js                       # Express app configuration
├── openapi.yml                  # OpenAPI specification
├── config/                      # Configuration files
├── routes/                      # Route definitions
│   ├── index.js                 # Main router
│   ├── memberRoutes.js          # Member routes
│   ├── bookRoutes.js            # Book routes
│   └── checkoutRoutes.js        # Checkout routes -------- only route defined as base is get all checkouts
├── controllers/                 # Request handlers
│   ├── memberController.js
│   ├── bookController.js
│   └── checkoutController.js
├── repositories/                # Data access layer
│   ├── memberRepository.js
│   ├── bookRepository.js
│   └── checkoutRepository.js
└── package.json                 # Dependencies
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

Or use nodemon for development:
```bash
npm run dev
```

## API Endpoints

### General
- `GET /healthz` - Health check
- `GET /api` - API info with all available endpoints

### Members
- `GET /api/members` - Get all members
- `GET /api/members/:id` - Get member by ID
- `POST /api/members` - Create new member
- `PUT /api/members/:id` - Update member
- `DELETE /api/members/:id` - Delete member

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get book by ID
- `POST /api/books` - Create new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book

### Checkouts
- `GET /api/checkouts` - Get all checkouts

## Sample Data

### Members (5 pre-populated)
Each member has:
- Name
- Email
- Membership Date
- Membership Type (Premium, Standard, Basic)

### Books (10 pre-populated)
Each book has:
- Title
- Author
- ISBN
- Published Year
- Genre
- Availability Status

## API Usage Examples

### Create a Member
```bash
curl -X POST http://localhost:3000/api/members \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "email": "john.smith@email.com",
    "membershipType": "Premium"
  }'
```

### Create a Book
```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Great Adventure",
    "author": "Jane Doe",
    "isbn": "978-1-234-56789-0",
    "publishedYear": 2024,
    "genre": "Adventure"
  }'
```

### Update Book Availability
```bash
curl -X PUT http://localhost:3000/api/books/1 \
  -H "Content-Type: application/json" \
  -d '{"available": false}'
```

## Environment Variables

Configure in `.env` file:
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)

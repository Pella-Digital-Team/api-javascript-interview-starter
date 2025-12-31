import { getAll as getAllBooks } from '../repositories/bookRepository.js';
import { getAll as getAllMembers } from '../repositories/memberRepository.js';
import { getAll as getCheckouts } from '../repositories/checkoutRepository.js';

const getAllCheckouts = (req, res) => {
  const checkouts = getCheckouts();
  const books = getAllBooks();
  const members = getAllMembers();
  
  const checkoutData = checkouts.map(checkout => {
    const book = books.find(b => b.id === checkout.bookId);
    const member = members.find(m => m.id === checkout.memberId);
    
    return {
      book: book ? {
        id: book.id,
        title: book.title,
        author: book.author,
        isbn: book.isbn
      } : null,
      member: member ? {
        id: member.id,
        name: member.name,
        email: member.email
      } : null,
      checkoutDate: checkout.checkoutDate
    };
  }).filter(item => item.book && item.member);
  
  res.json({
    checkouts: checkoutData,
    total: checkoutData.length
  });
};

export { getAllCheckouts };

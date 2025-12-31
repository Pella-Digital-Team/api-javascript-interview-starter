const checkouts = [
  { bookId: 3, memberId: 1, checkoutDate: '2024-12-15' },
  { bookId: 6, memberId: 2, checkoutDate: '2024-12-20' },
  { bookId: 10, memberId: 3, checkoutDate: '2024-12-28' }
];

const getAll = () => {
  return checkouts;
};

const count = () => {
  return checkouts.length;
};

export { getAll, count };

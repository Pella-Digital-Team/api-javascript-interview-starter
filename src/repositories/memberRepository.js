const members = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice.johnson@email.com',
    membershipDate: '2024-01-15',
    membershipType: 'Premium'
  },
  {
    id: 2,
    name: 'Bob Martinez',
    email: 'bob.martinez@email.com',
    membershipDate: '2024-03-22',
    membershipType: 'Standard'
  },
  {
    id: 3,
    name: 'Carol Davis',
    email: 'carol.davis@email.com',
    membershipDate: '2023-11-10',
    membershipType: 'Premium'
  },
  {
    id: 4,
    name: 'David Chen',
    email: 'david.chen@email.com',
    membershipDate: '2024-06-05',
    membershipType: 'Standard'
  },
  {
    id: 5,
    name: 'Emma Wilson',
    email: 'emma.wilson@email.com',
    membershipDate: '2024-08-30',
    membershipType: 'Basic'
  }
];

const getAll = () => {
  return members;
};

const getById = (id) => {
  return members.find(m => m.id === parseInt(id));
};

const create = (memberData) => {
  const newMember = {
    id: members.length > 0 ? Math.max(...members.map(m => m.id)) + 1 : 1,
    ...memberData,
    membershipDate: new Date().toISOString().split('T')[0]
  };
  members.push(newMember);
  return newMember;
};

const update = (id, memberData) => {
  const memberIndex = members.findIndex(m => m.id === parseInt(id));
  
  if (memberIndex === -1) {
    return null;
  }
  
  members[memberIndex] = {
    ...members[memberIndex],
    ...memberData
  };
  
  return members[memberIndex];
};

const remove = (id) => {
  const memberIndex = members.findIndex(m => m.id === parseInt(id));
  
  if (memberIndex === -1) {
    return false;
  }
  
  members.splice(memberIndex, 1);
  return true;
};

const count = () => {
  return members.length;
};

export { getAll, getById, create, update, remove, count };

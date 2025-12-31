import { getAll, getById, create, update, remove, count } from '../repositories/memberRepository.js';

const getAllMembers = (req, res) => {
  const members = getAll();
  res.json({
    members,
    total: count()
  });
};

const getMemberById = (req, res) => {
  const { id } = req.params;
  const member = getById(id);
  
  if (!member) {
    return res.status(404).json({ error: 'Member not found' });
  }
  
  res.json(member);
};

const createMember = (req, res) => {
  const { name, email, membershipType } = req.body;
  
  const memberData = {
    name,
    email,
    membershipType: membershipType || 'Basic'
  };
  
  const newMember = create(memberData);
  
  res.status(201).json({
    message: 'Member created successfully',
    member: newMember
  });
};

const updateMember = (req, res) => {
  const { id } = req.params;
  const { name, email, membershipType } = req.body;
  
  const updateData = {
    ...(name && { name }),
    ...(email && { email }),
    ...(membershipType && { membershipType })
  };
  
  const updatedMember = update(id, updateData);
  
  if (!updatedMember) {
    return res.status(404).json({ error: 'Member not found' });
  }
  
  res.json({
    message: 'Member updated successfully',
    member: updatedMember
  });
};

const deleteMember = (req, res) => {
  const { id } = req.params;
  
  const deleted = remove(id);
  
  if (!deleted) {
    return res.status(404).json({ error: 'Member not found' });
  }
  
  res.json({
    message: 'Member deleted successfully'
  });
};

export { getAllMembers, getMemberById, createMember, updateMember, deleteMember };

import express from 'express';
import {
    getAllMembers,
    getMemberById,
    createMember,
    updateMember,
    deleteMember,
} from '../controllers/memberController.js';

const router = express.Router();

router.get('/members', getAllMembers);
router.get('/members/:id', getMemberById);
router.post('/members', createMember);
router.put('/members/:id', updateMember);
router.delete('/members/:id', deleteMember);

export default router;

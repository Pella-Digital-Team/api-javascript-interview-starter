import express from 'express';
import { getAllCheckouts } from '../controllers/checkoutController.js';

const router = express.Router();

router.get('/checkouts', getAllCheckouts);

export default router;

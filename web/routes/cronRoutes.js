import express from 'express'
import { getLastOrders } from '../controllers/orderController.js';
const router = express.Router();

router.get('/lastOrders',getLastOrders)

export default router
import express from 'express';
import {
   createOrder,
   getAllOrders,
   getOrder,
   updateOrder,
} from '../controllers/orders.controllers';

const router = express.Router();

router.route('/').post(createOrder).get(getAllOrders);
router.route('/:orderId').get(getOrder).patch(updateOrder);

export default router;

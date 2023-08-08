import express from 'express';
import {
   createOrder,
   getAllOrders,
   getOrder,
   updateOrder,
} from '../controllers/orders.controllers';
import {
   getTrackingOrder,
   updateTrackingOrder,
} from '../controllers/tracking.controllers';

const router = express.Router();

router.route('/').post(createOrder).get(getAllOrders);
router.route('/:orderId').get(getOrder).patch(updateOrder);
router
   .route('/:orderId/tracking')
   .get(getTrackingOrder)
   .patch(updateTrackingOrder);

export default router;

import asyncHandler from 'express-async-handler';
import { StatusCodes } from 'http-status-codes';
import { BadRequestError, UnauthenticatedError } from '../errors';
import Orders from '../models/order.models';
import Tracking from '../models/tracking.models';

//  get tracking order controller
export const getTrackingOrder = asyncHandler(async (req, res) => {
   console.log('req.params.orderId >>>>>', req.params.orderId);

   const tracking = await Tracking.find({ orderId: req.params.orderId }).sort({
      timestamp: 1,
   });

   if (!tracking) throw new BadRequestError('Tracking information not found');

   res.json(tracking);
});

//  update tracking order controller
export const updateTrackingOrder = asyncHandler(async (req, res) => {
   const { status, location } = req.body;

   const order = await Orders.findById(req.params.orderId);

   if (!order) throw new BadRequestError('Order not found');

   if (order.user.toString() !== req.user._id.toString())
      throw new UnauthenticatedError('You are not authorized');

   const tracking = await Tracking.create({
      orderId: req.params.orderId,
      status,
      location,
   });

   res.status(StatusCodes.CREATED).json(tracking);
});

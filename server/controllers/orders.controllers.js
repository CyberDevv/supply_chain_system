import asyncHandler from 'express-async-handler';
import { StatusCodes } from 'http-status-codes';
import { BadRequestError, UnauthenticatedError } from '../errors';
import Orders from '../models/order.models';

//  create order controller
export const createOrder = asyncHandler(async (req, res) => {
   const {
      orderId,
      customerName,
      customerEmail,
      shippingAddress,
      originAddress,
      shipmentType,
      shipmentWeight,
      shipmentCost,
      orderDate,
      paymentMethod,
      orderStatus,
      products,
   } = req.body;
   const { _id } = req.user;

   if (!products || products.length === 0) {
      throw new BadRequestError('No order items');
   } else {
      const order = new Orders({
         orderId,
         customerName,
         customerEmail,
         shippingAddress,
         originAddress,
         shipmentType,
         shipmentWeight,
         shipmentCost,
         orderDate,
         paymentMethod,
         orderStatus: orderStatus.toLowerCase(),
         products,
         user: _id,
      });

      const createdOrder = await order.save();

      res.status(StatusCodes.CREATED).json(createdOrder);
   }
});

//  get all orders controller
export const getAllOrders = asyncHandler(async (req, res) => {
   const { _id } = req.user;

   const orders = await Orders.find({ user: _id });

   res.json(orders);
});

//  get an order controller
export const getOrder = asyncHandler(async (req, res) => {
   const { orderId } = req.params;

   const order = await Orders.findById(orderId);

   if (order) {
      res.json(order);
   } else {
      throw new BadRequestError('Order not found');
   }
});

//  update order controller
export const updateOrder = asyncHandler(async (req, res) => {
   const { orderId } = req.params;
   const { _id } = req.user;

   const order = await Orders.findById(orderId);

   if (order) {
      if (order.user.toString() === _id.toString()) {
         const {
            customerName,
            customerEmail,
            shippingAddress,
            originAddress,
            shipmentType,
            shipmentWeight,
            shipmentCost,
            orderDate,
            paymentMethod,
            orderStatus,
            products,
         } = req.body;

         order.customerName = customerName || order.customerName;
         order.customerEmail = customerEmail || order.customerEmail;
         order.shippingAddress = shippingAddress || order.shippingAddress;
         order.orderDate = orderDate || order.orderDate;
         order.paymentMethod = paymentMethod || order.paymentMethod;
         order.orderStatus = orderStatus || order.orderStatus;
         order.products = products || order.products;
         order.originAddress = originAddress || order.originAddress;
         order.shipmentType = shipmentType || order.shipmentType;
         order.shipmentWeight = shipmentWeight || order.shipmentWeight;
         order.shipmentCost = shipmentCost || order.shipmentCost;

         const updatedOrder = await order.save();

         res.json(updatedOrder);
      } else {
         throw new UnauthenticatedError('Not authorized to update this order');
      }
   } else {
      throw new BadRequestError('Order not found');
   }
});

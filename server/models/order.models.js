const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
   orderId: {
      type: String,
      required: true,
   },
   customerName: {
      type: String,
      required: true,
   },
   user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
   },
   customerEmail: {
      type: String,
      required: true,
   },
   shippingAddress: {
      type: String,
      required: true,
   },
   originAddress: {
      type: String,
      required: true,
   },
   shipmentType: {
      type: String,
      required: true,
   },
   shipmentWeight: {
      type: Number,
      required: true,
   },
   shipmentCost: {
      type: Number,
      required: true,
   },
   products: [
      {
         name: {
            type: String,
            required: true,
         },
         quantity: {
            type: Number,
            required: true,
         },
         price: {
            type: Number,
            required: true,
         },
      },
   ],
   orderDate: {
      type: Date,
      default: Date.now,
   },
   paymentMethod: {
      type: String,
      required: true,
   },
   orderStatus: {
      type: String,
      enum: ['pending', 'processing', 'shipped', 'delivered'],
      default: 'pending',
   },
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;

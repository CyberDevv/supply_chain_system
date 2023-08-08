const mongoose = require('mongoose');

const trackingSchema = new mongoose.Schema({
   orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true,
   },
   status: {
      type: String,
      required: true,
   },
   location: {
      type: String,
      required: true,
   },
   timestamp: {
      type: Date,
      default: Date.now,
   },
});

const Tracking = mongoose.model('Tracking', trackingSchema);

module.exports = Tracking;

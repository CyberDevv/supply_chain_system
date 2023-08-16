const mongoose = require('mongoose');

const contractSchema = new mongoose.Schema({
   name: {
      type: String,
      required: true,
   },
   abi: {
      type: Object,
      required: true,
   },
   address: {
      type: String,
      required: true,
   },
});

const contract = mongoose.model('Contract', contractSchema);

module.exports = contract;

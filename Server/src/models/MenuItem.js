const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: String,
  image: String,
  category: String, // changed from ObjectId to String
  price: Number,
  isVeg: Boolean,
  rating: Number,
  description: String
});

module.exports = mongoose.model('MenuItem', menuItemSchema);

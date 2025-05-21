// models/Category.js
const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String } // optional, no default
});

module.exports = mongoose.model('Category', CategorySchema);

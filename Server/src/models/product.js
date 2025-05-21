const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  image: String,
  category: String,
  // add other fields as needed
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;

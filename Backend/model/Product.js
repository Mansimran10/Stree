const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  category: { type: String, required: true }, // e.g., clothes, shoes, accessories
  price: { type: Number, required: true },
  image: { type: String }, // image URL
  stock: { type: Number, default: 1 },
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);

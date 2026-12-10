const mongoose = require('mongoose');

module.exports = mongoose.model('Product', new mongoose.Schema({
    name:     { type: String, required: true },
    category: { type: String, required: true },
    price:    { type: Number, required: true, min: 0 },
    image:    { type: String, required: true },
    description: String, material: String, color: String,
    stock: Number, featured: Boolean
    }));
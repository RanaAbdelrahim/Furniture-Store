const mongoose = require('mongoose');

module.exports = mongoose.model('Order', new mongoose.Schema({
    customerName: { type: String, required: true },
    phone:        { type: String, required: true },
    address:      { type: String, required: true },
    items: {
    type: [{ productId: String, name: String, price: Number,
            quantity: { type: Number, min: 1 } }],
    validate: v => v.length > 0
    },
    total: Number, paymentMethod: String
    }, { timestamps: true }));
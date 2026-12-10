require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Order = require('./models/Order');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// ===== Member 2: GET /api/products =====

// ===== end Member 2 =====

// ===== Member 3: GET /:id, POST, PUT =====

// ===== end Member 3 =====

// ===== Member 4: DELETE =====

// ===== end Member 4 =====

// ===== Member 5: GET /api/orders =====

// ===== end Member 5 =====

// ===== Member 6: POST /api/orders =====

// ===== end Member 6 =====

app.use((err, req, res, next) => {
    const bad = ['ValidationError', 'CastError'].includes(err.name);
    res.status(bad ? 400 : err.status || 500).json({ message: err.message });
    });

const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/furniture';
const port = process.env.PORT || 3000;
mongoose.connect(uri).then(() =>
    app.listen(port, () => console.log(`http://localhost:${port}`)));
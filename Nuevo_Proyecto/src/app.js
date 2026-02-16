const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

// ROUTES
app.use('/auth', require('./routes/auth.routes'));
app.use('/productos', require('./routes/products.routes'));

module.exports = app;

const express = require('express');
const Product = require('../models/product');
const auth = require('../middlewares/auth');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  const productos = await Product.find();
  res.json(productos);
});

router.post('/', auth, async (req, res) => {
    const product = await Product.create(req.body);
    res.status(201).json(product);
});


router.get('/:id', auth, async (req, res) => {
    const product = await Product.findById(req.params.id);
    res.status(200).json(product);
});

router.put('/:id', auth, async (req, res) => {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(product);
});

router.delete('/:id', auth, async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.status(204).send();
});
module.exports = router;
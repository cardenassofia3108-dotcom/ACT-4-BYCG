const express = require('express');
const User = require('../models/Users');

const router = express.Router();

router.post('/', async (req, res) => {
    const user = await User.create(req.body);
    res.status(201).json(user);
});

router.get('/', async (req, res) => {
    const users = await User.find();
    res.json(users);
});


router.get('/:id', async (req, res) => {
    const user = await User.findById(req.params.id);
    res.status(200).json(user);
});

router.put('/:id', async (req, res) => {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(user);
});

router.delete('/:id', async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.status(204).send();
});
module.exports = router;
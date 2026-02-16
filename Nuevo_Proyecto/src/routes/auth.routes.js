const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/Users');

const router = express.Router();
const SECRET = 'Shhh_No_telling';

router.post('/register', async (req, res) => {
  const { usuario, password } = req.body;

  if (!usuario || !password) {
    return res.status(400).json({ mensaje: 'Datos incompletos' });
  }

  const existe = await User.findOne({ usuario });
  if (existe) {
    return res.status(409).json({ mensaje: 'Usuario ya existe' });
  }

  const hash = await bcrypt.hash(password, 10);
  await User.create({ usuario, password: hash });

  res.status(201).json({ mensaje: 'Usuario registrado' });
});

router.post('/login', async (req, res) => {
  const { usuario, password } = req.body;

  const user = await User.findOne({ usuario });
  if (!user) {
    return res.status(404).json({ mensaje: 'Usuario no existe' });
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    return res.status(401).json({ mensaje: 'Contraseña incorrecta' });
  }

  const token = jwt.sign(
    { id: user._id, usuario },
    SECRET,
    { expiresIn: '1hr' }
  );

  res.json({ token });
});

module.exports = router;

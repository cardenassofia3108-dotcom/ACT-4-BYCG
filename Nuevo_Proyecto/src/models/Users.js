const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  usuario: String,
  password: String,
  role: {
    type: String,
    enum: ['usuario', 'admin'],
    default: 'usuario'
  }
});
module.exports = mongoose.model('User', userSchema);
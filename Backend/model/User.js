// models/User.js
const mongoose = require('mongoose');
const {Schema}=mongoose;
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },       // name mandatory
  email: { type: String, required: true, unique: true }, // unique email
  password: { type: String, required: true },   // password mandatory
});

// Model export
module.exports = mongoose.model('User', UserSchema);

// Backend/routes/auth.js
const express = require('express');
const User = require('../model/User');
const bcrypt = require('bcryptjs');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const JWT_SECRET = "hey12@";


//Signup
router.post("/signup", [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Enter a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters')

], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // Agar validation fail hota hai
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const salt = await bcrypt.genSalt(10);
    const secPass = await bcrypt.hash(req.body.password, salt);
    const user = new User({
      name: req.body.name,
      email: req.body.email,
      password: secPass
    });
    await user.save();   // wait until data is saved
    res.status(201).json({ message: "Done" })
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "errors" });
  }
});



//Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ errors: "Invalid Email" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ errors: "Invalid Password" });
    }
    const payload = { userId: user._id };
    const token = jwt.sign(payload, JWT_SECRET);
    console.log("logim done");
    res.json({ message: "Login Done", token });

  }
  catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
})



module.exports = router
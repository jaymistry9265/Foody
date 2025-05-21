const jwt = require('jsonwebtoken');
const User = require('../models/User');
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');
const { OAuth2Client } = require('google-auth-library');
require('dotenv').config();


const ADMIN_EMAIL = 'jaymistry938@gmail.com';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: ADMIN_EMAIL,
    pass: 'kqeu rflf cenm xdhe'
  }
});


const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID); // or use GOOGLE_CLIENT_ID if it's declared
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production', // Set to true in production (requires HTTPS)
  sameSite: 'Strict', // or 'Lax' depending on cross-site needs
  maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
};

// ✅ Send Confirmation Email
const sendConfirmationEmail = async (email, subject, message) => {
  const mailOptions = {
    from: `"Foody" <${process.env.ADMIN_EMAIL}>`,
    to: email,
    subject,
    html: `<p>${message}</p>`,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Confirmation email sent to ${email}`);
  } catch (error) {
    console.error("Error sending confirmation email:", error.message);
  }
};

// ✅ SIGNUP
const signup = async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;
  if (password !== confirmPassword) return res.status(400).json({ message: 'Passwords do not match' });

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword,provider:'local' });
    await newUser.save();

    const token = jwt.sign({ id: newUser._id, email: newUser.email }, JWT_SECRET, { expiresIn: '7d' });
    res.cookie('token', token, COOKIE_OPTIONS);

    // Send confirmation email
    const subject = "Welcome to Foody!";
    const message = `Hello ${name},\n\nThank you for signing up at Foody...`;
    await sendConfirmationEmail(email, subject, message);

    res.status(201).json({ message: 'User created successfully', user: { name, email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ LOGIN
const login = async (req, res) => {

  const { email, password, remember } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user || !user.password) return res.status(404).json({ message: 'User not found' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn });


     const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Lax',
      maxAge: remember ? 7 * 24 * 60 * 60 * 1000 : 60 * 60 * 1000, // 7d or 1h in ms
    };

    res.cookie('token', token, cookieOptions);

    const subject = "Login Successful!";
    const message = `Hello ${user.name},\n\nYou have successfully logged in to Foody!`;
    await sendConfirmationEmail(user.email, subject, message);

    res.json({ message: "Login successful", user: { name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ GOOGLE LOGIN
const google = async (req, res) => {
      console.log("Google login API hit");

  const { token } = req.body;

  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name } = payload;

    let user = await User.findOne({ email });
    if (!user) {
      user = new User({ name, email, provider: 'google' });
      await user.save();
    }

    const jwtToken = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    res.cookie('token', jwtToken, COOKIE_OPTIONS);

    const subject = "Google Login Successful!";
    const message = `Hello ${name},\n\nYou have successfully logged in to Foody using Google.`;
    await sendConfirmationEmail(user.email, subject, message);

    res.json({ message: "Google login successful", user: { name: user.name, email: user.email } });
  } catch (err) {
    res.status(401).json({ error: 'Invalid Google token' });
  }
};

module.exports = { login, signup, google };

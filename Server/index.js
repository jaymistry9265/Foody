const dotenv = require('dotenv')
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const user = require('./src/routes/user')
const cartRoutes = require('./src/routes/cart'); // Adjust path if needed
const menuRoutes = require('./src/routes/category');
const contactRoutes = require('./src/routes/contact'); // Adjust path as needed

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(bodyParser.json());
app.use(cookieParser());

// ✅ Serve static images
app.use('/uploadsCategory', express.static(path.join(__dirname, 'uploadsCategory')));
app.use('/uploadsMenu', express.static(path.join(__dirname, 'uploadsMenu')));

app.use('/users',user);
app.use('/cart', cartRoutes);
app.use('/category', menuRoutes); 
app.use('/contact', contactRoutes);

mongoose.connect('mongodb://127.0.0.1:27017/foodapp', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

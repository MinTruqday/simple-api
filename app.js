const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/authRoutes'); // Import the routes

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.json());
app.use(cookieParser());
app.use(
  session({
    secret: 'secret-key',  // You should replace this with a real secret in production
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Set to true if using https
  })
);

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/simple_api', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('MongoDB connected');
}).catch((err) => {
  console.error('Error connecting to MongoDB:', err);
});

// Routes
app.use('/auth', authRoutes);  // Use the auth routes

// Start the server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

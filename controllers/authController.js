// controllers/authController.js

exports.registerUser = (req, res) => {
  res.send('Register route');
};

exports.loginUser = (req, res) => {
  // Example: set a cookie named 'token' with a dummy value
  res.cookie('token', 'dummy-token-value', { httpOnly: true });
  res.send('Login successful, cookie set');
};

exports.logoutUser = (req, res) => {
  res.send('Logout route');
};

exports.profile = (req, res) => {
  // Read the 'token' cookie
  const token = req.cookies.token;
  if (token) {
    res.send(`Profile route. Token: ${token}`);
  } else {
    res.status(401).send('No token found. Please log in.');
  }
};

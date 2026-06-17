const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Basic health check route
app.get('/', (req, res) => {
  res.send('Water and Ice API is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
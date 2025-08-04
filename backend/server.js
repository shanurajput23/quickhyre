const express = require('express');
const cors = require('cors');
const app = express();

// Make sure this file exists in the same directory
const data = require('./vehicle-data.json');

app.use(cors());

app.get('/api/vehicle', (req, res) => {
  res.json(data);
});

app.listen(3000, () => {
  console.log('Server is running at http://localhost:3000');
});
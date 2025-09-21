// Express server to serve the AI diet generation endpoint
const express = require('express');
require('dotenv').config({ path: '../.env' }); // Load .env file from the parent directory
const bodyParser = require('body-parser');
const cors = require('cors');

const generateDiet = require('./generateDiet');
const askAI = require('./askAI');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/generateDiet', generateDiet);
app.use('/api/askAI', askAI);

const PORT = process.env.PORT || 5001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`AI Diet API server running on port ${PORT}`);
});

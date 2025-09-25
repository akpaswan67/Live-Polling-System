const dotenv = require('dotenv');

dotenv.config();

const config = {
  PORT: process.env.PORT || 10000,
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || 'http://localhost:5173'
};

module.exports = config;



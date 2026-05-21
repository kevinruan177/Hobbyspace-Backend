require('dotenv').config();

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';
const JWT_SECRET = process.env.JWT_SECRET;
const DATABASE_URL = process.env.DATABASE_URL;

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET is not defined in environment variables');
}

if (!DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in environment variables');
}

module.exports = {
  PORT,
  NODE_ENV,
  JWT_SECRET,
  DATABASE_URL,
  isDevelopment: NODE_ENV === 'development',
  isProduction: NODE_ENV === 'production',
};

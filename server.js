const dotenv = require('dotenv');
dotenv.config({ path: './config.env' });

const connectDB = require('./config/database');
const app = require('./app');

const PORT = process.env.PORT || 3001;

// Connect to database
connectDB().then(() => {
  const server = app.listen(PORT, () => {
    console.log(`App running in ${process.env.NODE_ENV} mode on port ${PORT}...`);
  });
}).catch(error => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
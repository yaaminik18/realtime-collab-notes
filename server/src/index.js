require('dotenv').config();
const http = require('http');
const mongoose = require('mongoose');
const app = require('./app');
const createSocket = require('./sockets');
const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI ;
Console.log(MONGO_URI);
async function start() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');
  
  const server = http.createServer(app);
  createSocket(server);
  server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

start().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
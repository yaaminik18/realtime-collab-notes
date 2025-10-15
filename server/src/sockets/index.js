const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
let io;
let onlineUsers = new Map();

module.exports = function createSocket(server) {
io = new Server(server, { cors: { origin: process.env.CORS_ORIGIN || '*' } });

io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  try {
    const decoded = jwt.verify(token, 'secret');
    socket.user = decoded;
    next();
  } catch (err) {
    next(new Error('Authentication error'));
  }
});

io.on('connection', socket => {
  // Add user to online list
  onlineUsers.set(socket.id, socket.user);
  io.emit('users:online', Array.from(onlineUsers.values()));
  
  socket.on('note:update', async (payload) => {
    try {
      const updated = await require('../service/notes.service').update(payload.id, payload, socket.user);
      io.emit('note:updated', updated);
    } catch (e) {
      socket.emit('note:update:failed', { message: e.message });
    }
  });
  
  socket.on('note:delete', async (payload) => {
    try {
      await require('../service/notes.service').delete(payload.id, socket.user);
      io.emit('note:deleted', { id: payload.id });
    } catch (e) {
      socket.emit('note:delete:failed', { message: e.message });
    }
  });
  
  socket.on('disconnect', () => {
    onlineUsers.delete(socket.id);
    io.emit('users:online', Array.from(onlineUsers.values()));
  });
});

return io;
};

module.exports.getIO = () => io;
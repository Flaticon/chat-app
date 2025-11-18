const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

io.on('connection', (socket) => {
  console.log('Conectado:', socket.id);
  
  // Join room
  socket.on('join', (room) => {
    socket.join(room);
    io.to(room).emit('message', `${socket.id} se unió a ${room}`);
  });
  
  // Chat
  socket.on('chat', ({ room, text }) => {
    io.to(room).emit('message', `${socket.id}: ${text}`);
  });
  
  socket.on('disconnect', () => {
    console.log('Desconectado:', socket.id);
  });
});

server.listen(3000);
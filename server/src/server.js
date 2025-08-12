const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const app = express();
const server = http.createServer(app);

// ✅ Enhanced CORS configuration
const corsOptions = {
  origin: 'http://localhost:5173',
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
};
app.use(cors(corsOptions));
// Handle preflight requests
app.options('*', cors(corsOptions)); // Enable preflight for all routes

// ✅ Express middleware
app.use(cookieParser());
app.use(express.json());

// ✅ Mount routes
const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);

// ✅ Enhanced Socket.io setup
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    credentials: true,
    allowedHeaders: ['Authorization'],
    methods: ['GET', 'POST']
  }
});

const connectedUsers = new Map();

io.on('connection', (socket) => {
  console.log('New client connected');
  
  socket.on('identify', (userId) => {
    connectedUsers.set(userId, socket.id);
    console.log(`User ${userId} connected with socket ID ${socket.id}`);
  });

  socket.on('disconnect', () => {
    for (const [userId, socketId] of connectedUsers.entries()) {
      if (socketId === socket.id) {
        connectedUsers.delete(userId);
        console.log(`User ${userId} disconnected`);
        break;
      }
    }
  });
});

module.exports = { app, server, io, connectedUsers };
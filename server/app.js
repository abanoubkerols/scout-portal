import express from 'express';
import cors from 'cors';
import { createServer } from 'node:http';
import { Server } from 'socket.io';
import authRoutes from './routes/auth.routes.js';
import { corsOptions } from './config/cors.js';
import { isDatabaseConnected } from './config/database.js';
import { authenticateSocket } from './sockets/authenticateSocket.js';
import { attachSectorChat } from './sockets/sectorChat.js';

export function createApp() {
  const app = express();
  const server = createServer(app);

  app.use(cors(corsOptions));
  app.use(express.json({ limit: '16kb' }));
  app.get('/api/health', (_request, response) => {
    const connected = isDatabaseConnected();
    response.status(connected ? 200 : 503).json({
      status: connected ? 'ok' : 'database-unavailable',
      service: 'scout-sector-api',
    });
  });
  app.use('/api/auth', authRoutes);

  const io = new Server(server, {
    cors: {
      origin: corsOptions.origin,
      methods: corsOptions.methods,
    },
    maxHttpBufferSize: 16_384,
  });
  io.use(authenticateSocket);
  attachSectorChat(io);

  return { app, server, io };
}
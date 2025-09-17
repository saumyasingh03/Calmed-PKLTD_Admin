import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import connectDB from './config/database.js';

import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import roleRoutes from './routes/roles.js';
import projectRoutes from './routes/projects.js';
import taskRoutes from './routes/tasks.js';
import permissionRoutes from './routes/permissions.js';
import uploadRoutes from './routes/upload.js';
import { errorHandler } from './middleware/errorHandler.js';
import { initializeDefaultData } from './utils/initializeData.js';
import chatRoutes from './routes/chatRoutes.js';
import { initializeSocket } from './sockets//socket.js';
import http from 'http';



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from server/.env
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();



const server = http.createServer(app);


const PORT = process.env.PORT || 3005;

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Create uploads directory if it doesn't exist
import fs from 'fs';
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('📁 Created uploads directory');
}

// Serve uploaded files
app.use('/uploads', express.static(uploadsDir));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/permissions', permissionRoutes);
app.use('/api/upload', uploadRoutes);

app.use('/api/chats', chatRoutes);

//saumya routes
import imageRoutes from "./routes/imageRoutes.js";
app.use("/api/images", imageRoutes);

import memberRoutes from "./routes/memberRoutes.js";
app.use("/api/members", memberRoutes);

import documentRoutes from "./routes/documentRoutes.js";
app.use("/api/documents", documentRoutes);






initializeSocket(server); // ✅ Socket logic modularized here



// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});







// Error handling middleware
app.use(errorHandler);

// Initialize default data after database connection is established
const initializeApp = async () => {
  try {
    await initializeDefaultData();
    console.log('🎉 Application initialized successfully');
  } catch (error) {
    console.error('❌ Application initialization failed:', error);
  }
};

// Start server and initialize app
const startServer = async () => {
  try {
    // Connect to MongoDB first
    await connectDB();
    
    // Start the server
    app.listen(PORT, async () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📊 Dashboard API: http://localhost:${PORT}/api`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
      console.log(`🔗 CORS Origin: ${process.env.CORS_ORIGIN}`);
      
      // Initialize app data after database is connected
      await initializeApp();
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export default app;
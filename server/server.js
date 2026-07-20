import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middlewares
app.use(express.json()); // Parse JSON body payloads
app.use(cors()); // Allow CORS requests from frontend client (localhost:5173)

// Mount API routes
app.use('/api/auth', authRoutes);

// Base check endpoint
app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'NutriFit Auth API is running smoothly' });
});

// Fallback Route handler
app.use((req, res, next) => {
  res.status(404).json({ success: false, error: 'Endpoint not found' });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in development mode on port ${PORT}`);
});

// Handle unhandled database or promise rejections gracefully
process.on('unhandledRejection', (err, promise) => {
  console.error(`Unhandled Promise Rejection: ${err.message}`);
  server.close(() => process.exit(1));
});

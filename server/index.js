import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import sessionRoutes from './routes/sessions.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'Server is running', timestamp: new Date() });
});

// API routes
app.use('/api/sessions', sessionRoutes);

// Connect to MongoDB
const connectDB = async () => {
    try {
        if (!MONGODB_URI) {
            console.warn(
                '⚠️  MONGODB_URI not set. Using in-memory data store.'
            );
            console.warn('To use MongoDB, add MONGODB_URI to .env file');
            console.log(
                'Example: MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/workflow'
            );
            return;
        }

        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');
    } catch (error) {
        console.error('❌ MongoDB connection error:', error.message);
        console.log(
            'Running in offline mode - data will be stored in memory only'
        );
    }
};

// Start server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
        console.log(`📊 API available at http://localhost:${PORT}/api`);
        console.log(`💚 Health check: http://localhost:${PORT}/health`);
    });
};

// Error handling
app.use((err, req, res, next) => {
    console.error('❌ Error:', err);
    res.status(err.status || 500).json({
        error: err.message || 'Internal server error',
    });
});

startServer();

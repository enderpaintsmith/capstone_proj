import mongoose from 'mongoose';

// Connect the application to MongoDB
async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('MongoDB connected successfully');
        // Confirm which database the application is using
        console.log(`Database: ${mongoose.connection.name}`);
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);

        process.exit(1);
    }
}

export default connectDB;
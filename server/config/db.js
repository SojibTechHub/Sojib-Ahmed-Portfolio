import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.warn(`MongoDB connection warning: ${error.message}`);
    console.warn('Server continuing in fallback mode — start MongoDB or set MONGODB_URI in server/.env for Admin persistence.');
    return false;
  }
};

export default connectDB;

import mongoose from 'mongoose';

let connectPromise = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return true;
  if (!process.env.MONGODB_URI) {
    console.warn('MONGODB_URI is not set.');
    return false;
  }

  if (!connectPromise) {
    connectPromise = mongoose
      .connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      })
      .then((conn) => {
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return true;
      })
      .catch((error) => {
        connectPromise = null;
        console.warn(`MongoDB connection warning: ${error.message}`);
        console.warn('Server continuing in fallback mode — start MongoDB or set MONGODB_URI in server/.env for Admin persistence.');
        return false;
      });
  }

  return connectPromise;
};

export default connectDB;

import mongoose from 'mongoose';

export async function connectDB(mongoUri) {
  if (!mongoUri) {
    throw new Error('MONGODB_URI is required');
  }

  mongoose.set('strictQuery', true);

  await mongoose.connect(mongoUri);

  // Helpful in local dev; safe to keep (no secrets).
  // eslint-disable-next-line no-console
  console.log('✅ MongoDB connected');
}



import { connect } from 'http2';
import mongoose, { Mongoose } from 'mongoose';
import { use } from 'react';

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error('Please add your Mongo URI to .env');
}

type MongooseConnection = {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
};

let cached: MongooseConnection = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

export async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      dbName: 'clerkauthv5',
      connectTimeoutMS: 30000,
      bufferCommands: false,
      useNewUrlParser: true,
      useUnifiedTopology: true,
      useCreateIndex: true,
      useFindAndModify: false,
    };

    cached.promise =
      cached.promise ||
      mongoose.connect(MONGODB_URI, {
        dbName: 'clerkauthv5',
        connectTimeoutMS: 30000,
        bufferCommands: false,
      });
  }
  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (e) {
    cached.promise = null;
    throw e;
  }
}

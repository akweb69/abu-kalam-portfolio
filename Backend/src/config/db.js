import { MongoClient, ServerApiVersion } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const uri = (process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017').trim();
const dbName = (process.env.DB_NAME || 'myportfolio').trim();

let client = null;
let db = null;
let connectingPromise = null;

export async function connectDB() {
  if (db) return db;
  if (connectingPromise) return connectingPromise;

  connectingPromise = (async () => {
    try {
      client = new MongoClient(uri, {
        serverApi: {
          version: ServerApiVersion.v1,
          strict: true,
          deprecationErrors: true,
        },
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 15000,
      });

      await client.connect();
      await client.db('admin').command({ ping: 1 });
      console.log(`[MongoDB Native] Successfully connected to Atlas database: ${dbName}`);

      db = client.db(dbName);
      return db;
    } catch (error) {
      client = null;
      db = null;
      console.error('[MongoDB Native] Connection error:', error.message);
      return null;
    } finally {
      connectingPromise = null;
    }
  })();

  return connectingPromise;
}

export function getDB() {
  if (!db) {
    throw new Error('Database not connected. Please check MongoDB Atlas connectivity.');
  }
  return db;
}

export async function getOrConnectDB() {
  if (db) return db;
  const connected = await connectDB();
  if (!connected) {
    throw new Error('Database not connected. Please check MongoDB Atlas connectivity.');
  }
  return connected;
}

export async function closeDB() {
  if (client) {
    await client.close();
    client = null;
    db = null;
    console.log('[MongoDB Native] Connection closed.');
  }
}

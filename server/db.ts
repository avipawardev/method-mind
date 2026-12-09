import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { MongoClient, type Db } from "mongodb";

let loadedEnv = false;
let connecting: Promise<Db> | null = null;

function loadEnvFile() {
  if (loadedEnv) return;
  loadedEnv = true;
  const file = resolve(import.meta.dirname, "../.env");
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = value;
  }
}

export function loadLocalEnv() {
  loadEnvFile();
}

export function database(): Promise<Db> {
  loadEnvFile();
  const uri = process.env.MONGODB_URI;
  if (!uri) return Promise.reject(new Error("MONGODB_URI is not set."));
  if (!connecting) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000, maxPoolSize: 10 });
    connecting = client
      .connect()
      .then(async (connected) => {
        const db = connected.db("methodmind");
        await db.collection("users").createIndex({ email: 1 }, { unique: true });
        await db.collection("users").createIndex({ username: 1 }, { unique: true, sparse: true });
        await db.collection("users").createIndex({ googleId: 1 }, { unique: true, sparse: true });
        await db.collection("users").createIndex({ githubId: 1 }, { unique: true, sparse: true });
        await db.collection("sessions").createIndex({ tokenHash: 1 }, { unique: true });
        await db.collection("sessions").createIndex({ userId: 1 });
        await db.collection("sessions").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
        await db.collection("progress").createIndex({ userId: 1 }, { unique: true });
        await db.collection("support").createIndex({ userId: 1, updatedAt: -1 });
        await db.collection("support").createIndex({ updatedAt: -1 });
        console.log(`MongoDB connected (${db.databaseName})`);
        return db;
      })
      .catch((error: unknown) => {
        connecting = null;
        throw error;
      });
  }
  return connecting;
}

export function logError(error: unknown) {
  const message = error instanceof Error ? error.message : "Unknown error";
  console.error(message.replace(/mongodb(?:\+srv)?:\/\/\S+/gi, "mongodb://redacted"));
}

import mongoose from "mongoose";
import type { MongoConfig } from "../types/mongoConfig.types";

export const connectMongoDB = async (config: MongoConfig) => {
  const { subDomain, userName, password, cluster, dbName } = config;

  const uri = `mongodb+srv://${encodeURIComponent(userName)}:${encodeURIComponent(password)}@${cluster}.${subDomain}.mongodb.net/${dbName}?retryWrites=true&w=majority`;

  try {
    console.log("Connecting to MongoDB...");

    await mongoose.connect(uri);

    console.log("Connected to MongoDB Atlas");

    return mongoose;
  } catch (err: any) {
    console.error("Connection failed:", err.message);
    console.dir(err);

    return null;
  }
};

export async function disconnectMongoDB() {
  await mongoose.connection.close();
  console.log("Disconnected from MongoDB");
}
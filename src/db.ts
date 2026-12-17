import mongoose from "mongoose";
import { MONGO_URI } from "./config.js";


// Connexion à la base de données MongoDB

export async function connectToDatabase() : Promise<void> {
 try {
 if(!MONGO_URI) {
    throw new Error("MONGO_URI is not defined in the .env file.");
 }
  await mongoose.connect(MONGO_URI);
}
 catch (error) {
    console.error("Erreur de connexion à la base de données :", error);
  }
}  
// Charge le fichier .env s'il existe. process.loadEnvFile() est intégré à Node.js (20.12+) :
// pas besoin d'installer "dotenv". Sans fichier .env, on garde les valeurs par défaut.
try {
  process.loadEnvFile();
} catch {
  console.log("No .env file found: using default values.");
}

// Port d'écoute : le frontend (proxy Vite) appelle http://localhost:8080
export const PORT: number = Number(process.env.PORT ?? 8080);

export const MONGO_URI: string = process.env.MONGO_URI ?? "mongodb://localhost:27017/miniflix";

// --- Task 6: JWT settings ---------------------------------------------------
// The secret used to SIGN and VERIFY the tokens. Put a long random value in .env:
//   JWT_SECRET=<generate it with: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))">
// Never commit it, never send it to the frontend.
export const JWT_SECRET: string = process.env.JWT_SECRET ?? "";

// How long a token stays valid: "15m", "1h", "7d"... (format of the "ms" library)
export const JWT_EXPIRES_IN: string = process.env.JWT_EXPIRES_IN ?? "1h";
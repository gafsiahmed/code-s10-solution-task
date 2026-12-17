import app from "./app.js";
import { PORT } from "./config.js";
import { connectToDatabase } from "./db.js";

// Démarrage du connection avec mongoDB
try {
  await connectToDatabase();
  console.log("Connexion à la base de données réussie.");
} catch (error) {
  console.error("Erreur lors de la connexion à la base de données :", error);

  process.exit(1); // Arrête le serveur si la connexion échoue}
}

app.listen(PORT, () => {
  console.log(`Movies API is running at http://localhost:${PORT}/api`);
});

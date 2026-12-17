import express, { type Request, type Response } from "express";
import { logger } from "./middlewares/logger.middleware.js";
import { notFoundHandler, errorHandler } from "./middlewares/errors.middleware.js";
import healthRouter from "./routes/health.routes.js";
import moviesRouter from "./routes/movies.routes.js";
import usersRouter from "./routes/users.routes.js";
import authRouter from "./routes/auth.routes.js";


const app = express();

// Affiche chaque requête dans le terminal : date | méthode | url | statut | durée
app.use(logger);

// Rend le corps JSON des requêtes lisible dans req.body
app.use(express.json());

// Toutes les routes de l'API commencent par /api (le frontend appelle /api/...).
// Chaque groupe de routes a son propre fichier dans src/routes/.
app.use("/api/health", healthRouter);
app.use("/api/movies", moviesRouter);
app.use("/api/users", usersRouter); // user management (admin)
app.use("/api/auth", authRouter); // register / login / me (Task 6)


app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Welcome to the MiniFlix API",
  });
});

// Ces deux middlewares doivent rester APRÈS toutes les routes :
// - notFoundHandler : aucune route n'a répondu -> 404
// - errorHandler : une erreur a été levée (ex. JSON invalide) -> réponse d'erreur
app.use(notFoundHandler);
app.use(errorHandler);

export default app;

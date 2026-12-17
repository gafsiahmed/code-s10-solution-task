import { type Request, type Response, type NextFunction } from "express";

// Fourni : le logger de la séance précédente, avec le code de statut en plus.
// Gardez un œil sur le terminal pendant que vous cliquez dans le frontend :
// vous verrez passer chaque requête et le statut que votre API a renvoyé.
export function logger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    const todaysDate = new Date().toISOString();
    console.log(`${todaysDate} | ${req.method} | ${req.originalUrl} | ${res.statusCode} | ${duration} ms`);
  });

  next();
}

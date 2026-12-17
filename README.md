# Movies API with MongoDB : construire l'API avec Express + TypeScript


Vous retrouverez tout ce que vous avez appris pendant les séances : `express.Router()`, les controllers, les services, les models en mémoire, les codes HTTP, la validation des données et les middlewares. Le projet utilise **exactement les mêmes dépendances** que le projet todos : `express`, `typescript`, `tsx`, `@types/express`, `@types/node`. Rien d'autre.

---

## 1- Installation

```bash
cd movies-to-mongo
npm install
```

## 2- Cree un Fichier .env ou vous placer un variable d'env PORT 
```bash
PORT=8081
```
## Lancer l'api 
```bash
npm run dev
```

Vous devez voir : `Movies API is running at http://localhost:8081/api`

## Endpoints

| Méthode | Route | Description |
|---|---|---|
| GET | `/api/movies?q=&genre=&sort=&page=&pageSize=` | Rechercher des films |
| GET | `/api/movies/genres` | Liste des genres |
| GET | `/api/movies/:id` | Détail d'un film |
| POST | `/api/movies` | Créer un film |
| PUT | `/api/movies/:id` | Remplacer un film |
| DELETE | `/api/movies/:id` | Supprimer un film |
| GET | `/api/users` | Liste des utilisateurs |
| GET | `/api/users/:id` | Détail d'un utilisateur |
| POST | `/api/users` | Créer un utilisateur |
| PUT | `/api/users/:id` | Modifier un utilisateur (champs partiels) |
| DELETE | `/api/users/:id` | Supprimer un utilisateur |
| POST | `/api/auth/register` | Inscription (Tâche 6) |
| POST | `/api/auth/login` | Connexion (Tâche 6) |
| GET | `/api/auth/me` | Utilisateur connecté (Tâche 6) |

Toutes les requêtes de test sont dans `requests.http` (extension VS Code **REST Client**).

## Tâche 6 : Authentification & Autorisation

Suivez le PDF `Tache6-Auth-JWT.pdf`. Les fichiers à compléter contiennent des `TODO` et répondent `501` tant qu'ils ne sont pas implémentés.

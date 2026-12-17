import { type IMovieInput } from "../models/movies.models.js";
import { movieModel } from "../models/movies.models.js";

// Les filtres de GET /api/movies, déjà vérifiés par le controller.
export interface IMovieFilters {
  q: string;
  genre: string;
  sort: string;
  page: number;
  pageSize: number;
}

// Ajoute un "\" devant les caractères spéciaux des regex : "a.b" -> "a\.b"
function escapeRegex(text: string): string {
 return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}


export async function findAllGenres(): Promise<string[]> {
  const genres: string[] = await movieModel.distinct("genres").exec();
  return genres.sort();
}

export async function searchMovies(filters: IMovieFilters) {
  // 1. Recherche dans le titre (filter renvoie un nouveau tableau : on peut le trier sans toucher à movies)

  type filterType = {
    title?: { $regex: string; $options: string };
    genres?: string;
  };

  const filter: filterType = {};

  const querry = filters.q.trim();
  if(querry !== "") {
    filter.title = { $regex: escapeRegex(querry), $options: "i" };
  }

  // 2. Genre
  if (filters.genre !== "") {
    filter.genres = filters.genre;
  }
  // 3. Tri

  let sort : Record <string , -1 | 1> = {};
  if (filters.sort === "rating") {
    sort = { ratingAverage: -1 };
  }
  if (filters.sort === "year") {
    sort = { year: -1 };
  }
  if (filters.sort === "title") {
    sort = { title: 1 };
  }

  // 4. Pagination
  const skip = (filters.page - 1) * filters.pageSize;

  // we will ask mongoDb for the data 
  const items = await movieModel.find(filter)
  .sort(sort)
  .skip(skip)
  .limit(filters.pageSize);

  // pour calculer le nombre totale des films bch na3mlou cound documents fel model

  const totalItems = await movieModel.countDocuments(filter);
  return {
    items,
    totalItems,
    page: filters.page,
    pageSize: filters.pageSize,
   totalPages: Math.ceil(totalItems / filters.pageSize),
  }

}


// GET one movie by its MongoDB _id (null when it does not exist)
export async function getMovieById(id: string) {
  return await movieModel.findById(id);
}

// POST: create a new movie
export async function insertMovie(input: IMovieInput) {
  return await movieModel.create(input);
}

// PUT: replace the editable fields of a movie.
// Returns the UPDATED document (returnDocument: "after"), or null if the id does not exist.
// runValidators: true -> the schema rules (required, min, max...) also run on updates.
export async function replaceMovie(id: string, input: IMovieInput) {
  return await movieModel.findByIdAndUpdate(id, input, {
    returnDocument: "after",
    runValidators: true,
  });
}

// DELETE: remove a movie and return the deleted document (or null if not found)
export async function removeMovie(id: string) {
  return await movieModel.findByIdAndDelete(id);
}

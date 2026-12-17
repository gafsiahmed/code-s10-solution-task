import mongoose from "mongoose";
import { model } from "mongoose";
export interface IMovie {
  title: string;
  year: number;
  genres: string[];
  durationMinutes: number;
  synopsis: string;
  posterUrl: string;
  ratingAverage: number; // 0 si aucune note, sinon moyenne arrondie à 1 décimale
  ratingCount: number;
}

// Les champs envoyés par l'admin pour créer ou modifier un film (sans id ni notes).
export interface IMovieInput {
  title: string;
  year: number;
  genres: string[];
  durationMinutes: number;
  synopsis: string;
  posterUrl: string;
}

//  title: string;
//   year: number;
//   genres: string[];
//   durationMinutes: number;
//   synopsis: string;
//   posterUrl: string;
//   ratingAverage: number; // 0 si aucune note, sinon moyenne arrondie à 1 décimale
//   ratingCount: number;

const movieSchema = new mongoose.Schema<IMovie>({
  title: { type: String, required: true },
  year: { type: Number, required: true , min: 1888,max:2100 },
  genres: {type: [String], required: true },
  durationMinutes: {type: Number, required: true },
  synopsis: {type: String ,default: ""},
  posterUrl: {type: String ,default: ""},
  ratingAverage: {type: Number, default: 0 },
  ratingCount: {type: Number, default: 0 },
},{
  timestamps: true,
  toJSON: { virtuals: true },
}

);


export const movieModel = model<IMovie>("Movie", movieSchema);
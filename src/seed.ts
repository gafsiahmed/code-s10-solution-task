import mongoose from "mongoose";
import { MONGO_URI } from "./config.js";
import { IMovie , movieModel } from "./models/movies.models.js";
import { connectToDatabase } from "./db.js";
import { userModel } from "./models/users.models.js";
import { hashPassword } from "./utils/password.js";



function poster(id: number): string {
  return `https://picsum.photos/seed/miniflix-${id}/400/600`;
}


export const movies: IMovie[] = [
  {
    title: "The Quiet Harbor",
    year: 2019,
    genres: ["Drama"],
    durationMinutes: 112,
    synopsis:
      "A retired lighthouse keeper takes in a runaway teenager. Over one winter, both learn to speak again.",
    posterUrl: poster(1),
    ratingAverage: 4.7,
    ratingCount: 3,
  },
  {
    title: "Orbit of Ashes",
    year: 2023,
    genres: ["Sci-Fi", "Thriller"],
    durationMinutes: 128,
    synopsis:
      "The last crew of a failing space station discovers that their rescue ship was never sent.",
    posterUrl: poster(2),
    ratingAverage: 4.3,
    ratingCount: 3,
  },
  {
    title: "Paper Lanterns",
    year: 2008,
    genres: ["Romance", "Drama"],
    durationMinutes: 104,
    synopsis:
      "Two strangers meet every year at the same riverside festival, never asking each other's names.",
    posterUrl: poster(3),
    ratingAverage: 3.5,
    ratingCount: 2,
  },
  {
    title: "Lowland Heist",
    year: 2015,
    genres: ["Action", "Thriller"],
    durationMinutes: 117,
    synopsis:
      "A crew of engineers plans to rob a flood-control vault during the storm of the century.",
    posterUrl: poster(4),
    ratingAverage: 3.7,
    ratingCount: 3,
  },
  {
    title: "The Clockmaker's Garden",
    year: 2021,
    genres: ["Animation", "Adventure"],
    durationMinutes: 96,
    synopsis:
      "A curious girl finds a garden where every flower ticks, and time itself is starting to wilt.",
    posterUrl: poster(5),
    ratingAverage: 5,
    ratingCount: 2,
  },
  {
    title: "Salt and Static",
    year: 2012,
    genres: ["Documentary"],
    durationMinutes: 88,
    synopsis:
      "A portrait of the radio operators who still keep watch over a remote northern coastline.",
    posterUrl: poster(6),
    ratingAverage: 4,
    ratingCount: 1,
  },
  {
    title: "Midnight at the Laundromat",
    year: 2017,
    genres: ["Comedy", "Romance"],
    durationMinutes: 99,
    synopsis:
      "Two insomniacs keep meeting at the same 24-hour laundromat. Their socks keep getting mixed up.",
    posterUrl: poster(7),
    ratingAverage: 3.3,
    ratingCount: 3,
  },
  {
    title: "Hollow Pines",
    year: 2020,
    genres: ["Horror", "Thriller"],
    durationMinutes: 101,
    synopsis:
      "A family moves into a forest cabin where the trees seem to lean a little closer every night.",
    posterUrl: poster(8),
    ratingAverage: 3,
    ratingCount: 2,
  },
  {
    title: "Northbound Express",
    year: 1998,
    genres: ["Adventure", "Action"],
    durationMinutes: 121,
    synopsis:
      "A train conductor must protect a stolen map across three countries and one very long winter.",
    posterUrl: poster(9),
    ratingAverage: 3.5,
    ratingCount: 2,
  },
  {
    title: "A Year Without Rain",
    year: 2025,
    genres: ["Drama"],
    durationMinutes: 109,
    synopsis:
      "In a drought-stricken village, a young teacher organizes the town's most unlikely choir.",
    posterUrl: poster(10),
    ratingAverage: 0,
    ratingCount: 0,
  },
  {
    title: "Kitchen Wars",
    year: 2003,
    genres: ["Comedy"],
    durationMinutes: 92,
    synopsis:
      "Rival chefs are forced to share one tiny restaurant kitchen for a single chaotic summer.",
    posterUrl: poster(11),
    ratingAverage: 2.5,
    ratingCount: 2,
  },
  {
    title: "Signal From Kepler Station",
    year: 1995,
    genres: ["Sci-Fi", "Adventure"],
    durationMinutes: 135,
    synopsis:
      "An astronomer decodes a message that seems to come from her own observatory, forty years in the future.",
    posterUrl: poster(12),
    ratingAverage: 4.5,
    ratingCount: 2,
  },
];


// 1 - connect to database
await connectToDatabase();

const deletedMovies = await movieModel.deleteMany({});
console.log(`Deleted ${deletedMovies.deletedCount} movies from the database.`);

// 2 - insert movies
const insertedMovies = await movieModel.insertMany( movies);
console.log(`Inserted ${insertedMovies.length} movies into the database.`);

// 3 - create the first admin account
await userModel.deleteMany({});
await userModel.create({
  name: "Admin",
  email: "admin@miniflix.dev",
  password: await hashPassword("Admin1234!"),
  role: "admin",
});
console.log("Admin created: admin@miniflix.dev / Admin1234!");

await mongoose.disconnect();
import mongoose, { model } from "mongoose";

// The two roles of the application.
// "as const" makes TypeScript keep the exact strings, so Role = "user" | "admin".
export const ROLES = ["user", "admin"] as const;
export type Role = (typeof ROLES)[number];

// A user as stored in MongoDB
export interface IUser {
  name: string;
  email: string;
  password: string; // ALWAYS a bcrypt hash, never the plain password (see Task 6)
  role: Role;
}

// Body of POST /api/users (role is optional, defaults to "user")
export interface IUserInput {
  name: string;
  email: string;
  password: string;
  role?: Role;
}

// Body of PUT /api/users/:id : send only the fields you want to change
export type IUserUpdate = Partial<IUserInput>;

const userSchema = new mongoose.Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true, // MongoDB creates a unique index: two users cannot share an email
      lowercase: true, // "Ahmed@Mail.com" is saved as "ahmed@mail.com"
      trim: true,
    },
    // select: false -> the password is NOT returned by find() / findById() by default.
    // When you really need it (login), ask for it explicitly: .select("+password")
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, default: "user" },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      // Last safety net: never send the password (even hashed) or __v in a JSON response
      transform: (_doc, ret) => {
        const { password, __v, ...safeUser } = ret;
        return safeUser;
      },
    },
  },
);

export const userModel = model<IUser>("User", userSchema);

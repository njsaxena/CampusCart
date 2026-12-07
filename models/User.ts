//Katie Vona
//Mongoose schema and model definition for authenticated Boston University student accounts

import { Schema, models, model } from "mongoose";

// define schema for bu student users
const UserSchema = new Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        image: { type: String },
        gradYear: { type: String, default: "" },
        meetupSpot: { type: String, default: "" },
        contactHandle: { type: String, default: "" },
    },
    { timestamps: true }
);

// avoid recompiling model during reload
export const User = models.User || model("User", UserSchema);
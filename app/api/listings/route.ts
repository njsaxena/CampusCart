// Jayden Park
// Saves listing

import { auth } from "@/auth";
import { connectDB } from "@/lib/mongodb";
import mongoose from "mongoose";

const categories = ["Textbooks", "Cap & Gown", "Dorm", "Electronics", "Other"];
const conditions = ["New", "Like New", "Good", "Fair"];

export async function POST(request: Request) {

    // Get seller from signed in user
    const session = await auth();
    const seller = session?.user;

    if (!seller?.id || !seller.email) {
        return Response.json({ message: "Sign in to post a listing." }, { status: 401 });
    }

    const body = await request.json().catch(() => null);
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    const description = typeof body?.description === "string" ? body.description.trim() : "";
    const imageUrl = typeof body?.imageUrl === "string" ? body.imageUrl.trim() : "";
    const price = body?.price;
    const category = body?.category;
    const condition = body?.condition;

    // Check listing details to meet requirements
    if (!title || title.length > 80) {
        return Response.json({ message: "Enter a title of 1–80 characters." }, { status: 400 });
    }

    if (description.length > 1000) {
        return Response.json({ message: "1,000 characters or fewer." }, { status: 400 });
    }

    if (typeof price !== "number" || !Number.isFinite(price) || price < 0) {
        return Response.json({ message: "Enter a price of zero or more." }, { status: 400 });
    }

    if (!categories.includes(category) || !conditions.includes(condition)) {
        return Response.json({ message: "Choose a category and condition." }, { status: 400 });
    }

    if (imageUrl) {
        try {
            const url = new URL(imageUrl);

            if (url.protocol !== "http:" && url.protocol !== "https:") {
                return Response.json({ message: "Use an HTTP or HTTPS image URL." }, { status: 400 });
            }
        } catch {
            return Response.json({ message: "Enter a valid image URL." }, { status: 400 });
        }
    }

    try {
        await connectDB();
        const now = new Date();

        // Save listing with seller info
        const result = await mongoose.connection.collection("listings").insertOne({
            title,
            description,
            price,
            category,
            condition,
            imageUrl,
            status: "active",
            sellerId: seller.id,
            sellerName: seller.name,
            sellerEmail: seller.email,
            createdAt: now,
            updatedAt: now,
        });

        // return id so form can open listing
        return Response.json({ id: result.insertedId.toString() }, { status: 201 });
    } catch (error) {
        console.error("Could not create listing", error);
        return Response.json({ message: "Could not save your listing." }, { status: 500 });
    }
}
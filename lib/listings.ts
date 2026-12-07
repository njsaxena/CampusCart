import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";

export type Listing = {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  imageUrl: string;
  status: "active" | "sold";
  sellerName: string;
  sellerEmail: string;
  createdAt: string | null;
};

type ListingDocument = {
  _id: mongoose.Types.ObjectId;
  title?: unknown;
  description?: unknown;
  price?: unknown;
  category?: unknown;
  condition?: unknown;
  imageUrl?: unknown;
  status?: unknown;
  sellerName?: unknown;
  sellerEmail?: unknown;
  createdAt?: unknown;
};

function toListing(document: ListingDocument): Listing {
  const createdAt = document.createdAt ? new Date(document.createdAt as string | number | Date) : null;

  return {
    id: document._id.toString(),
    title: typeof document.title === "string" ? document.title : "Untitled listing",
    description: typeof document.description === "string" ? document.description : "",
    price: typeof document.price === "number" && Number.isFinite(document.price) ? document.price : 0,
    category: typeof document.category === "string" ? document.category : "Other",
    condition: typeof document.condition === "string" ? document.condition : "",
    imageUrl: typeof document.imageUrl === "string" ? document.imageUrl : "",
    status: document.status === "sold" ? "sold" : "active",
    sellerName: typeof document.sellerName === "string" ? document.sellerName : "BU student",
    sellerEmail: typeof document.sellerEmail === "string" ? document.sellerEmail : "",
    createdAt: createdAt && !Number.isNaN(createdAt.getTime()) ? createdAt.toISOString() : null,
  };
}

export async function getActiveListings(): Promise<Listing[]> {
  await connectDB();
  const documents = await mongoose.connection
    .collection("listings")
    .find({ status: "active" })
    .sort({ createdAt: -1 })
    .toArray();

  return documents.map((document) => toListing(document as ListingDocument));
}

export async function getListingById(id: string): Promise<Listing | null> {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;

  await connectDB();
  const document = await mongoose.connection.collection("listings").findOne({
    _id: new mongoose.Types.ObjectId(id),
  });

  return document ? toListing(document as ListingDocument) : null;
}
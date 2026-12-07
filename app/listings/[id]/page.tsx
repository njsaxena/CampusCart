/** Nikhil: Loads one public listing for the detail view. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ListingDetail from "@/components/ListingDetail";
import { getListingById } from "@/lib/listings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Listing details | CampusCart",
};

export default async function ListingPage({ params }: PageProps<"/listings/[id]">) {
  const { id } = await params;
  // Invalid or missing IDs use Next.js's standard not-found page.
  const listing = await getListingById(id);

  if (!listing) notFound();

  return <ListingDetail listing={listing} />;
}
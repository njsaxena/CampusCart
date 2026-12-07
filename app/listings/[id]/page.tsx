/** Loads one public listing and renders its full product details. */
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
  const listing = await getListingById(id);

  if (!listing) notFound();

  return <ListingDetail listing={listing} />;
}
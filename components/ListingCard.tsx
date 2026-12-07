"use client";

// Nikhil: Displays a listing summary and links it to the detail page.
import Image from "next/image";
import type { Listing } from "@/lib/listings";
import { CardBody, CardLink, ImageFrame, MissingImage } from "@/components/ListingCard.styles";

function formatPrice(price: number) {
  if (price === 0) return "Free";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: price % 1 === 0 ? 0 : 2,
  }).format(price);
}

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <CardLink href={`/listings/${listing.id}`} aria-label={`${listing.title}, ${formatPrice(listing.price)}`}>
      <ImageFrame>
        {listing.imageUrl ? (
          <Image src={listing.imageUrl} alt={listing.title} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 25vw" unoptimized />
        ) : (
          // Use a category placeholder when the seller did not add an image.
          <MissingImage aria-label={`No photo for ${listing.title}`}>
            <span>BU</span>
            <span>{listing.category}</span>
          </MissingImage>
        )}
      </ImageFrame>
      <CardBody>
        <p className="category">{listing.category}</p>
        <h3>{listing.title}</h3>
        <p className="price">{formatPrice(listing.price)}</p>
        {listing.condition && <p className="condition">{listing.condition}</p>}
      </CardBody>
    </CardLink>
  );
}
"use client";

// Nikhil: Presents a listing and its seller contact information.
import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/lib/listings";
import { DetailColumns, DetailLayout, Info, Photo, SellerPanel } from "@/components/ListingDetail.styles";

function formatPrice(price: number) {
  if (price === 0) return "Free";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: price % 1 === 0 ? 0 : 2,
  }).format(price);
}

export default function ListingDetail({ listing }: { listing: Listing }) {
  // Include the item title in the message opened by the contact link.
  const subject = encodeURIComponent(`CampusCart listing: ${listing.title}`);

  return (
    <DetailLayout>
      <Link className="back" href="/">Back to Browse</Link>
      <DetailColumns>
        <Photo>
          {listing.imageUrl ? (
            <Image src={listing.imageUrl} alt={listing.title} fill sizes="(max-width: 780px) 100vw, 60vw" unoptimized priority />
          ) : (
            <div className="fallback" role="img" aria-label={`No photo available for ${listing.title}`}>
              <span>BU</span>
              <span>{listing.category}</span>
            </div>
          )}
        </Photo>
        <Info>
          <p className="category">{listing.category}</p>
          <h1>{listing.title}</h1>
          <p className="price">{formatPrice(listing.price)}</p>
          <div className="badges">
            {listing.condition && <span className="badge">{listing.condition}</span>}
            <span className={`badge${listing.status === "sold" ? " sold" : ""}`}>
              {listing.status === "sold" ? "Sold" : "Available"}
            </span>
          </div>
          <h2>About this item</h2>
          <p className="description">{listing.description || "The seller hasn't added a description yet."}</p>
          <SellerPanel>
            <p className="seller-label">Listed by</p>
            <p className="seller-name">{listing.sellerName}</p>
            {listing.status === "active" && listing.sellerEmail ? (
              <a href={`mailto:${listing.sellerEmail}?subject=${subject}`}>Contact seller</a>
            ) : listing.status === "sold" ? (
              <p className="unavailable">This item has been marked as sold.</p>
            ) : (
              <p className="unavailable">Seller contact information is unavailable.</p>
            )}
          </SellerPanel>
        </Info>
      </DetailColumns>
    </DetailLayout>
  );
}

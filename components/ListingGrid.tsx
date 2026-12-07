"use client";

// Nikhil: Shows listing cards or a simple empty state.
import type { Listing } from "@/lib/listings";
import ListingCard from "@/components/ListingCard";
import { EmptyState, Grid } from "@/components/ListingGrid.styles";

export default function ListingGrid({ listings }: { listings: Listing[] }) {
  // Avoid rendering an empty grid when there are no active items.
  if (listings.length === 0) {
    return (
      <EmptyState>
        <h3>No listings yet.</h3>
        <p>There are no active items to show right now.</p>
      </EmptyState>
    );
  }

  return (
    <Grid aria-label="Active marketplace listings">
      {listings.map((listing) => <ListingCard key={listing.id} listing={listing} />)}
    </Grid>
  );
}
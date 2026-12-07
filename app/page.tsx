/** Nikhil: Renders the active listings on the Browse page. */
import type { Metadata } from "next";
import ListingGrid from "@/components/ListingGrid";
import BrowsePage, { BrowseHeader, BrowseMain } from "@/components/BrowsePage";
import { getActiveListings } from "@/lib/listings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Browse campus finds | CampusCart",
  description: "Browse textbooks, dorm gear, and more listed by BU students.",
};

export default async function HomePage() {
  // Load listings on the server so the first render includes current items.
  const listings = await getActiveListings();

  return (
    <BrowsePage>
      <BrowseMain>
        <BrowseHeader>
          <div>
            <p className="eyebrow">BOSTON UNIVERSITY STUDENT MARKETPLACE</p>
            <h1>Trade directly with BU students</h1>
            <p className="intro">Find your next semester essentials, or pass yours along to another Terrier</p>
          </div>
        </BrowseHeader>

        <section aria-labelledby="listings-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE CAMPUS CART</p>
              <h2 id="listings-heading">Recently listed</h2>
            </div>
            <span className="result-count">{listings.length} {listings.length === 1 ? "item" : "items"}</span>
          </div>
          <ListingGrid listings={listings} />
        </section>
      </BrowseMain>
    </BrowsePage>
  );
}

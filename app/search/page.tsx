// CampusCart Search Page (allows users to search/filter listings)
// Author: Michelle Lim

import SearchBar from "@/components/SearchBar";
import ListingGrid from "@/components/ListingGrid";
import {searchListings} from "@/lib/listings";
import {SearchPageContainer, SearchHeader, ResultsHeader, EmptyResults} from "@/components/SearchPage.styles";

export default async function SearchPage ({
    searchParams}: {
        searchParams: Promise<{
            keyword?: string
            category?: string;
            condition?: string;
            minPrice?: string;
            maxPrice?: string;
        }>
    }) {
    //get each filter's value or set to empty string
    const params = await searchParams;
    const keyword = params.keyword || "";
    const category = params.category || "";
    const condition = params.condition || "";
    const minPrice = params.minPrice || "";
    const maxPrice = params.maxPrice || "";

    //get matching listings from MongoDB
    const listings = await searchListings(
        keyword,
        category,
        condition,
        minPrice,
        maxPrice
    );

    return (
        <SearchPageContainer>
            <SearchHeader>
                <h1>Search Listings</h1>
                <p>Find textbooks, dorm supplies, and other college necessities!</p>
            </SearchHeader>

            <SearchBar />

            <ResultsHeader>
                <h2>Search Results</h2>
                <p>Listings found: {listings.length}</p>
            </ResultsHeader>

            {/*display match listings or empty search result message*/}
            {listings.length === 0 ? (
                <EmptyResults>
                    <h3>No matching listings found.</h3>
                </EmptyResults>
            ) : (
                <ListingGrid listings={listings} />
            )}
        </SearchPageContainer>
    );
}
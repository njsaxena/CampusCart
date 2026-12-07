// CampusCart Search Page (allows users to search/filter listings)
// Author: Michelle Lim

import SearchBar from "@/components/SearchBar";

export default async function SearchPage ({
    searchParams}: {
        searchParams: Promise<{
            keyword?: string
            category?: string;
            minPrice?: string;
            maxPrice?: string;
        }>
    }) {
    const params = await searchParams;
    const keyword = params.keyword || "";
    const category = params.category || "";
    const minPrice = params.minPrice || "";
    const maxPrice = params.maxPrice || "";

    return (
        <main>
            <h1>Search Listings</h1>
            <p>Find textbooks, dorm supplies, and other college necessities!</p>
            <SearchBar />
            <h2>Search Results</h2>
            <p>Searching for: {keyword}</p>
            <p>Category: {category}</p>
            <p>Minimum Price: {minPrice}</p>
            <p>Maximum Price: {maxPrice}</p>
        </main>
    );
}
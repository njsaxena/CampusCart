// CampusCart SearchBar Component (allows users to enter search keyword)
// Author: Michelle Lim

"use client";

import {useState} from "react";
import {useRouter} from "next/navigation";
import {SearchContainer, FilterRow, FilterGroup, FilterLabel, SearchInput, CategorySelect, ButtonRow, SearchButton, ClearButton} from "@/components/SearchBar.styles";

export default function SearchBar() {
    const [keyword, setKeyword] = useState("");
    const [category, setCategory] = useState("");
    const [condition, setCondition] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const router = useRouter();

    //handle search button's click and apply selected filters
    function doSearch() {
        //check if prices are negative
        if (Number(minPrice) < 0 || Number(maxPrice) < 0) {
            alert("Prices cannot be negative.");
            return;
        }

        //check if the min price is greater than max price
        if (minPrice !== "" && maxPrice !== "") {
            if (Number(minPrice) > Number(maxPrice)) {
                alert("Minimum price cannot exceed maximum price.");
                return;
            }
        }

        //create URL search parameters & store filter values
        const params = new URLSearchParams();
        params.set("keyword", keyword);

        //ONLY add filters if user provided values
        if (category !== "") {
            params.set("category", category);
        }
        if (condition !== "") {
            params.set("condition", condition);
        }
        if (minPrice !== "") {
            params.set("minPrice", minPrice);
        }
        if (maxPrice !== "") {
            params.set("maxPrice", maxPrice);
        }

        //go to search page with new URL parameters
        router.push("/search?" + params.toString());
    }

    function clearFilters() {
        setKeyword("");
        setCategory("");
        setCondition("");
        setMinPrice("");
        setMaxPrice("");

        //remove added URL parameters
        router.push("/search");
    }

    return (
        <SearchContainer>
            <FilterRow>
                {/*keyword state set to what user types*/}
                <FilterGroup>
                    <FilterLabel>Keyword</FilterLabel>
                    <SearchInput id = "keyword"
                                 type = "text"
                                 placeholder = "Search listings..."
                                 value = {keyword}
                                 onChange={(e) => setKeyword(e.target.value)}
                    />
                </FilterGroup>

                {/*filter listings by item category*/}
                <FilterGroup>
                    <FilterLabel>Category</FilterLabel>
                    <CategorySelect id = "category"
                                    value = {category}
                                    onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">All</option>
                        <option value="Textbooks">Textbooks</option>
                        <option value="Cap & Gown">Cap & Gown</option>
                        <option value="Dorm">Dorm</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Other">Other</option>
                    </CategorySelect>
                </FilterGroup>

                {/*filter listings by item condition*/}
                <FilterGroup>
                    <FilterLabel>Condition</FilterLabel>
                    <CategorySelect id="condition"
                                    value={condition}
                                    onChange={(e) => setCondition(e.target.value)}
                    >
                        <option value="">All</option>
                        <option value="New">New</option>
                        <option value="Like New">Like New</option>
                        <option value="Good">Good</option>
                        <option value="Fair">Fair</option>
                    </CategorySelect>
                </FilterGroup>

                {/*set lower bound of price range*/}
                <FilterGroup>
                    <FilterLabel>Min Price ($)</FilterLabel>
                    <SearchInput id = "minPrice"
                                 type = "number"
                                 placeholder = "Min Price"
                                 value = {minPrice}
                                 onChange={(e) => setMinPrice(e.target.value)}
                    />
                </FilterGroup>

                {/*set upper bound of price range*/}
                <FilterGroup>
                    <FilterLabel>Max Price ($)</FilterLabel>
                    <SearchInput id = "maxPrice"
                                 type = "number"
                                 placeholder = "Max Price"
                                 value = {maxPrice}
                                 onChange={(e) => setMaxPrice(e.target.value)}
                    />
                </FilterGroup>
            </FilterRow>

            {/*buttons to apply or reset search filters*/}
            <ButtonRow>
                <SearchButton onClick={doSearch}>
                    Search
                </SearchButton>
                <ClearButton onClick={clearFilters}>
                    Clear Filters
                </ClearButton>
            </ButtonRow>
        </SearchContainer>
    );
}
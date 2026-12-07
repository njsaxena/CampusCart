// CampusCart SearchBar Component (allows users to enter search keyword)
// Author: Michelle Lim

"use client";

import {useState} from "react";
import {useRouter} from "next/navigation";

export default function SearchBar() {
    const [keyword, setKeyword] = useState("");
    const [category, setCategory] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const router = useRouter();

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

        const params = new URLSearchParams();
        params.set("keyword", keyword);
        if (category !== "") {
            params.set("category", category);
        }
        if (minPrice !== "") {
            params.set("minPrice", minPrice);
        }
        if (maxPrice !== "") {
            params.set("maxPrice", maxPrice);
        }

        router.push("/search?" + params.toString());
    }

    function clearFilters() {
        setKeyword("");
        setCategory("");
        setMinPrice("");
        setMaxPrice("");

        router.push("/search");
    }

    return (
        <div>
            <input type = "text"
                   placeholder="Search listings..."
                   value={keyword}
                   onChange={(e) => setKeyword(e.target.value)}
            />
            <select value={category}
                    onChange={(e) => setCategory(e.target.value)}
            >
                <option value="">All Categories</option>
                <option value="Supplies">Supplies</option>
                <option value="Furniture">Furniture</option>
            </select>
            <label>Min Price ($)</label>
            <input
                id="minPrice"
                type="number"
                placeholder="Min Price"
                min="0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
            />
            <label>Max Price ($)</label>
            <input
                id="maxPrice"
                type="number"
                placeholder="Max Price"
                min="0"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
            />
            <button onClick={doSearch}
                    style={{
                        backgroundColor: "red",
                        color: "white",
                        padding: "10px 20px",
                        borderRadius: "5px",
                        marginRight: "10px"
                    }}
            >Search</button>
            <button onClick={clearFilters}
                    style={{
                        border: "1px solid red",
                        color: "black",
                        padding: "10px 20px",
                        borderRadius: "5px",
                    }}
            >Clear Filters</button>
        </div>
    );
}
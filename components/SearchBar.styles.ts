// CampusCart SearchBar Styled-Components
// Author: Michelle Lim

"use client";

import styled from "styled-components";

//container for all search inputs and filters
export const SearchContainer = styled.div`
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radii.large};
    padding: 20px;
    margin: 20px 0;
`;

//container for search inputs
export const FilterRow = styled.div`
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 15px;

    //two filters per row 
    @media (max-width: 640px) {
        grid-template-columns: repeat(2, 1fr);
    }
`;

//container for individual input and label
export const FilterGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
`;

//label for each search filter
export const FilterLabel = styled.label`
    color: ${({ theme }) => theme.colors.ink};
    font-size: 14px;
    font-weight: 600;
`;

//keyword and price input styling
export const SearchInput = styled.input`
    padding: 12px;
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radii.medium};
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 14px;
    width: 100%;
`;

//category dropdown styling
export const CategorySelect = styled.select`
    padding: 12px;
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radii.medium};
    background: ${({ theme }) => theme.colors.surface};
    font-size: 14px;
    width: 100%;
`;

//container for Search and Clear Filters buttons
export const ButtonRow = styled.div`
    display: flex;
    gap: 12px;
    margin-top: 20px;

    /* Stack buttons vertically on mobile */
    @media (max-width: 640px) {
        flex-direction: column;
    }
`;

//search button
export const SearchButton = styled.button`
    background: ${({ theme }) => theme.colors.scarlet};
    color: white;
    border: none;
    border-radius: ${({ theme }) => theme.radii.medium};
    padding: 12px 24px;
`;

//clear filters button
export const ClearButton = styled.button`
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.scarlet};
    border: 1px solid ${({ theme }) => theme.colors.scarlet};
    border-radius: ${({ theme }) => theme.radii.medium};
    padding: 12px 24px;
`;
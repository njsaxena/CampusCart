// CampusCart Search Page Styled-Components
// Author: Michelle Lim

"use client";

import styled from "styled-components";

//container for entire search page
export const SearchPageContainer = styled.main`
    width: min(1280px, calc(100% - 48px));
    margin: 0 auto;
    padding: 48px 0 80px;
    color: ${({ theme }) => theme.colors.ink};

    @media (max-width: 640px) {
        width: 90%;
        padding-top: 32px;
    }
`;

//header containing page title and introduction blurb
export const SearchHeader = styled.header`
    h1 {
        margin: 0;
        font: 400 clamp(38px, 5vw, 66px)/1.02
            ${({ theme }) => theme.fonts.display};
    }

    p {
        color: ${({ theme }) => theme.colors.muted};
        font-size: 16px;
        line-height: 1.6;
    }
`;

//container for results heading and listing count
export const ResultsHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    margin: 32px 0 18px;

    h2 {
        margin: 0;
        font-weight: 400;
        font-size: 30px;
        line-height: 1.15;
        ${({ theme }) => theme.fonts.display};
    }

    p {
        color: ${({ theme }) => theme.colors.muted};
        font-size: 14px;
    }
`;

//display message when no listings match search filters
export const EmptyResults = styled.div`
    background: ${({ theme }) => theme.colors.surface};
    border: 1px dashed ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radii.large};
    padding: 60px 24px;
    text-align: center;

    h3 {
        font: 400 28px ${({ theme }) => theme.fonts.display};
    }

    p {
        color: ${({ theme }) => theme.colors.muted};
        font-size: 14px;
        margin: 0;
    }
`;
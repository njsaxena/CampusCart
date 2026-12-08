// Jayden Park
// Styles sell page

"use client";

import styled from "styled-components";

export const SellPageFrame = styled.main`
    min-height: calc(100vh - 72px);
    background: ${({ theme }) => theme.colors.canvas};
    color: ${({ theme }) => theme.colors.ink};
`;

export const SellMain = styled.div`
    width: min(960px, calc(100% - 32px));
    margin: 0 auto;
    padding: 40px 0 64px;
    
    h1 {
        margin: 0 0 24px;
        font: 400 42px/1.1 ${({ theme }) => theme.fonts.display};
    }
`;

export const SellLayout = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
    align-items: start;
    gap: 24px;
    
    @media (max-width: 700px) {  
        grid-template-columns: 1fr;  
    }
`;

export const Fields = styled.form`
    display: grid;
    gap: 8px;
    padding: 20px;
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radii.medium};
    background: ${({ theme }) => theme.colors.surface};
    
    label {
        font-weight: 700;
    }
    
    input, select, textarea {
        box-sizing: border-box;
        width: 100%;
        margin-bottom: 8px;
        padding: 10px;
        border: 1px solid ${({ theme }) => theme.colors.line};
        border-radius: 6px;
        background: ${({ theme }) => theme.colors.surface};
        color: inherit;
        font: inherit;
    }
    
    textarea {
        resize: vertical;
    }

    button[type="submit"] {
        background: ${({ theme }) => theme.colors.scarlet};
        color: white;
        padding: 12px;
        border: 0;
    }
`;

export const Preview = styled.section`
    min-width: 0;
    
    h2 {
        margin: 0 0 12px;
        font: 400 24px ${({ theme }) => theme.fonts.display};
    }
`;

export const PreviewCard = styled.div`
    overflow: hidden;
    overflow-wrap: anywhere;
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radii.medium};
    background: ${({ theme }) => theme.colors.surface};
`;
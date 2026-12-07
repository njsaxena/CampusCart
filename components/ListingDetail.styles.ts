"use client";

// Nikhil: Theme-based styles for the listing detail layout.
import styled from "styled-components";

export const DetailLayout = styled.main`
  width: min(1120px, calc(100% - 48px));
  margin: 0 auto;
  padding: 32px 0 76px;
  color: ${({ theme }) => theme.colors.ink};

  .back {
    display: inline-flex;
    min-height: 40px;
    align-items: center;
    color: ${({ theme }) => theme.colors.green};
    font-size: 13px;
    font-weight: 700;
    text-decoration: none;
  }

  .back:hover,
  .back:focus-visible {
    color: ${({ theme }) => theme.colors.scarlet};
    outline: 2px solid ${({ theme }) => theme.colors.scarlet};
    outline-offset: 3px;
  }

  @media (max-width: 640px) {
    width: min(100% - 32px, 1120px);
    padding-top: 20px;
  }
`;

export const DetailColumns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(300px, 0.8fr);
  gap: 48px;
  align-items: start;
  margin-top: 20px;

  @media (max-width: 780px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 25px;
  }
`;

export const Photo = styled.div`
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.medium};
  background: ${({ theme }) => theme.colors.placeholder};

  img {
    object-fit: cover;
  }

  .fallback {
    display: grid;
    width: 100%;
    height: 100%;
    place-content: center;
    gap: 8px;
    color: ${({ theme }) => theme.colors.green};
    text-align: center;
  }

  .fallback span:first-child {
    font: 400 58px ${({ theme }) => theme.fonts.display};
  }

  .fallback span:last-child {
    color: ${({ theme }) => theme.colors.muted};
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
`;

export const Info = styled.section`
  .category {
    margin: 0 0 10px;
    color: ${({ theme }) => theme.colors.green};
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h1 {
    margin: 0;
    font: 400 clamp(30px, 4vw, 48px)/1.08 ${({ theme }) => theme.fonts.display};
    letter-spacing: 0;
  }

  .price {
    margin: 18px 0;
    color: ${({ theme }) => theme.colors.scarlet};
    font-size: 29px;
    font-weight: 800;
  }

  .badges {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 24px;
  }

  .badge {
    padding: 7px 10px;
    border-radius: ${({ theme }) => theme.radii.small};
    background: ${({ theme }) => theme.colors.greenWash};
    color: ${({ theme }) => theme.colors.green};
    font-size: 12px;
    font-weight: 700;
  }

  .sold {
    background: ${({ theme }) => theme.colors.scarletWash};
    color: ${({ theme }) => theme.colors.scarlet};
  }

  h2 {
    margin: 0 0 9px;
    font-size: 14px;
  }

  .description {
    margin: 0;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 15px;
    line-height: 1.7;
    white-space: pre-wrap;
  }
`;

export const SellerPanel = styled.aside`
  margin-top: 28px;
  padding-top: 22px;
  border-top: 1px solid ${({ theme }) => theme.colors.line};

  .seller-label {
    margin: 0 0 5px;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 12px;
  }

  .seller-name {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
  }

  a {
    display: flex;
    min-height: 48px;
    align-items: center;
    justify-content: center;
    margin-top: 18px;
    border-radius: ${({ theme }) => theme.radii.small};
    background: ${({ theme }) => theme.colors.scarlet};
    color: ${({ theme }) => theme.colors.surface};
    font-size: 14px;
    font-weight: 700;
    text-decoration: none;
    transition: background 140ms ease;
  }

  a:hover,
  a:focus-visible {
    background: ${({ theme }) => theme.colors.scarletHover};
    outline: 2px solid ${({ theme }) => theme.colors.ink};
    outline-offset: 2px;
  }

  .unavailable {
    margin: 13px 0 0;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 13px;
  }
`;
"use client";

// Nikhil: Theme-based styles for listing cards and their image fallback.
import Link from "next/link";
import styled from "styled-components";

export const CardLink = styled(Link)`
  display: block;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radii.medium};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.ink};
  text-decoration: none;
  transition: border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.green};
    box-shadow: 0 8px 24px rgb(25 36 31 / 9%);
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.scarlet};
    outline-offset: 3px;
  }
`;

export const ImageFrame = styled.div`
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.placeholder};

  img {
    object-fit: cover;
    transition: transform 220ms ease;
  }

  ${CardLink}:hover & img {
    transform: scale(1.035);
  }
`;

export const MissingImage = styled.div`
  display: grid;
  width: 100%;
  height: 100%;
  place-content: center;
  gap: 7px;
  color: ${({ theme }) => theme.colors.green};
  text-align: center;

  span:first-child {
    font: 400 26px ${({ theme }) => theme.fonts.display};
  }

  span:last-child {
    color: ${({ theme }) => theme.colors.muted};
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
`;

export const CardBody = styled.div`
  padding: 16px;

  .category {
    margin: 0 0 8px;
    color: ${({ theme }) => theme.colors.green};
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  h3 {
    overflow: hidden;
    margin: 0;
    font-size: 16px;
    font-weight: 700;
    line-height: 1.35;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .price {
    margin: 10px 0 0;
    color: ${({ theme }) => theme.colors.scarlet};
    font-size: 18px;
    font-weight: 800;
  }

  .condition {
    margin: 8px 0 0;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 12px;
  }
`;
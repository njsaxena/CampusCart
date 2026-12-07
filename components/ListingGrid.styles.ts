"use client";

// Nikhil: Responsive grid and empty-state styles for Browse.
import styled from "styled-components";

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 1050px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: 760px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  @media (max-width: 480px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const EmptyState = styled.div`
  padding: 56px 24px;
  border: 1px dashed ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radii.medium};
  background: ${({ theme }) => theme.colors.surface};
  text-align: center;

  h3 {
    margin: 0;
    font: 400 27px ${({ theme }) => theme.fonts.display};
  }

  p {
    margin: 10px auto 0;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 14px;
    line-height: 1.6;
  }
`;
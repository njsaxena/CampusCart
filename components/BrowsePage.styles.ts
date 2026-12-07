"use client";

// Nikhil: Theme-based layout styles for the Browse page.
import styled from "styled-components";

export const PageFrame = styled.main`
  min-height: calc(100vh - 72px);
  background: ${({ theme }) => theme.colors.canvas};
  color: ${({ theme }) => theme.colors.ink};
`;

export const Main = styled.div`
  width: min(1280px, calc(100% - 48px));
  margin: 0 auto;
  padding: 48px 0 80px;

  .section-heading {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
    margin: 2px 0 18px;
  }

  .section-heading .eyebrow {
    margin: 0 0 7px;
    color: ${({ theme }) => theme.colors.green};
    font: 700 11px ${({ theme }) => theme.fonts.body};
    letter-spacing: 0.1em;
  }

  .section-heading h2 {
    margin: 0;
    font: 400 30px/1.15 ${({ theme }) => theme.fonts.display};
  }

  .result-count {
    padding-bottom: 4px;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 13px;
    white-space: nowrap;
  }

  @media (max-width: 640px) {
    width: min(100% - 32px, 1280px);
    padding-top: 32px;

    .section-heading h2 {
      font-size: 26px;
    }
  }
`;

export const Header = styled.header`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding: 24px 0 34px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};

  .eyebrow {
    margin: 0 0 14px;
    color: ${({ theme }) => theme.colors.green};
    font: 700 11px ${({ theme }) => theme.fonts.body};
    letter-spacing: 0.1em;
  }

  h1 {
    max-width: 720px;
    margin: 0;
    font: 400 clamp(38px, 5vw, 66px)/1.02 ${({ theme }) => theme.fonts.display};
    letter-spacing: 0;
  }

  .intro {
    max-width: 560px;
    margin: 16px 0 0;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 16px;
    line-height: 1.6;
  }

  @media (max-width: 700px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 18px;
  }
`;
"use client";

// Nikhil: Shared themed styles for the BU sign-in page.
import styled from "styled-components";

export const Page = styled.main`
  display: flex;
  min-height: calc(100vh - 69px);
  align-items: center;
  justify-content: center;
  padding: 32px 16px;
`;

export const Card = styled.section`
  width: min(100%, 440px);
  padding: 32px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radii.large};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: 0 8px 26px rgb(25 36 31 / 6%);
  text-align: center;
`;

export const BrandMark = styled.div`
  display: grid;
  width: 48px;
  height: 48px;
  place-items: center;
  margin: 0 auto 16px;
  border-radius: ${({ theme }) => theme.radii.medium};
  background: ${({ theme }) => theme.colors.scarletWash};
  color: ${({ theme }) => theme.colors.scarlet};
  font-size: 19px;
  font-weight: 800;
`;

export const Title = styled.h1`
  margin: 0 0 8px;
  color: ${({ theme }) => theme.colors.ink};
  font-size: 24px;
  font-weight: 800;
`;

export const Description = styled.p`
  margin: 0 0 24px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 14px;
  line-height: 1.6;
`;

export const AccessDenied = styled.div`
  margin-bottom: 20px;
  padding: 12px;
  border: 1px solid #f3c7c4;
  border-radius: ${({ theme }) => theme.radii.medium};
  background: ${({ theme }) => theme.colors.scarletWash};
  color: ${({ theme }) => theme.colors.scarletHover};
  font-size: 13px;
  text-align: left;

  code {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
`;

export const SignInButton = styled.button`
  display: flex;
  width: 100%;
  min-height: 48px;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 10px 16px;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.medium};
  background: ${({ theme }) => theme.colors.scarlet};
  color: ${({ theme }) => theme.colors.surface};
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background 140ms ease;

  &:hover {
    background: ${({ theme }) => theme.colors.scarletHover};
  }

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.ink};
    outline-offset: 3px;
  }
`;

export const GoogleMark = styled.svg`
  width: 20px;
  height: 20px;
`;

export const Footnote = styled.p`
  margin: 22px 0 0;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 12px;
`;
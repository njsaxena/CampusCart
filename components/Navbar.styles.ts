"use client";

// Nikhil: Shared styled-components for the responsive navigation bar.
import Link from "next/link";
import styled from "styled-components";

export const Nav = styled.nav`
  width: 100%;
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
  background: ${({ theme }) => theme.colors.surface};
`;

export const Inner = styled.div`
  display: flex;
  width: min(1024px, calc(100% - 32px));
  min-height: 68px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0 auto;

  @media (max-width: 640px) {
    align-items: stretch;
    flex-direction: column;
    justify-content: center;
    gap: 10px;
    padding: 12px 0;
  }
`;

export const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colors.scarlet};
  font-size: 20px;
  font-weight: 800;
  text-decoration: none;
  white-space: nowrap;
`;

export const BrandIcon = styled.img`
  display: block;
  width: 30px;
  height: 30px;
  object-fit: contain;
`;

export const Links = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 22px;
  color: ${({ theme }) => theme.colors.ink};
  font-size: 13px;
  font-weight: 600;

  @media (max-width: 640px) {
    justify-content: space-between;
    gap: 10px;
    font-size: 12px;
  }
`;

export const NavLink = styled(Link)`
  color: inherit;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    color: ${({ theme }) => theme.colors.scarlet};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.scarlet};
    outline-offset: 3px;
  }
`;

export const ProfileLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: ${({ theme }) => theme.radii.medium};
  background: ${({ theme }) => theme.colors.scarletWash};
  color: ${({ theme }) => theme.colors.scarlet};
  text-decoration: none;

  &:hover,
  &:focus-visible {
    background: ${({ theme }) => theme.colors.greenWash};
    color: ${({ theme }) => theme.colors.green};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.scarlet};
    outline-offset: 2px;
  }
`;

export const LoginLink = styled(Link)`
  padding: 7px 12px;
  border-radius: ${({ theme }) => theme.radii.medium};
  background: ${({ theme }) => theme.colors.scarlet};
  color: ${({ theme }) => theme.colors.surface};
  text-decoration: none;

  &:hover,
  &:focus-visible {
    background: ${({ theme }) => theme.colors.scarletHover};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ink};
    outline-offset: 2px;
  }
`;

export const Avatar = styled.img`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
`;

export const NavbarFallback = styled.div`
  height: 69px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
  background: ${({ theme }) => theme.colors.surface};
`;
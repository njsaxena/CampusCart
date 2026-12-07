"use client";

// Nikhil: Shared styled-components for Profile sections and listing actions.
import Link from "next/link";
import styled from "styled-components";

export const ProfilePageShell = styled.main`
  display: flex;
  width: min(768px, calc(100% - 32px));
  flex-direction: column;
  gap: 28px;
  margin: 0 auto;
  padding: 40px 0 64px;
`;

const Section = styled.section`
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radii.medium};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: 0 4px 16px rgb(25 36 31 / 4%);
`;

export const HeaderSection = styled(Section)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;

  @media (max-width: 560px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

export const PreferencesSection = styled(Section)``;
export const ListingsSection = styled(Section)``;

export const ProfileIdentity = styled.div`
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 16px;
`;

export const ProfileAvatar = styled.img`
  width: 64px;
  height: 64px;
  flex: 0 0 64px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 50%;
  object-fit: cover;
`;

export const AvatarFallback = styled.div`
  display: grid;
  width: 64px;
  height: 64px;
  flex: 0 0 64px;
  place-items: center;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.scarletWash};
  color: ${({ theme }) => theme.colors.scarlet};
  font-size: 22px;
  font-weight: 800;
`;

export const ProfileInfo = styled.div`
  min-width: 0;
`;

export const NameRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`;

export const Name = styled.h1`
  margin: 0;
  color: ${({ theme }) => theme.colors.ink};
  font-size: 24px;
  font-weight: 800;
`;

export const ClassBadge = styled.span`
  padding: 4px 8px;
  border-radius: ${({ theme }) => theme.radii.small};
  background: ${({ theme }) => theme.colors.greenWash};
  color: ${({ theme }) => theme.colors.green};
  font-size: 11px;
  font-weight: 700;
`;

export const Email = styled.p`
  overflow-wrap: anywhere;
  margin: 4px 0 0;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 13px;
`;

export const VerifiedBadge = styled.span`
  display: inline-block;
  margin-top: 8px;
  padding: 4px 9px;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.scarletWash};
  color: ${({ theme }) => theme.colors.scarlet};
  font-size: 11px;
  font-weight: 700;
`;

const SecondaryButton = styled.button`
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radii.small};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.ink};
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.canvas};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.scarlet};
    outline-offset: 2px;
  }
`;

export const SignOutButton = styled(SecondaryButton)``;

export const SectionTitle = styled.h2`
  margin: 0;
  color: ${({ theme }) => theme.colors.ink};
  font-size: 18px;
  font-weight: 800;
`;

export const SectionDescription = styled.p`
  margin: 6px 0 18px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 13px;
  line-height: 1.55;
`;

export const ProfileForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const FormField = styled.div`
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 6px;
`;

export const FieldLabel = styled.label`
  color: ${({ theme }) => theme.colors.ink};
  font-size: 12px;
  font-weight: 700;
`;

const FieldControl = styled.input`
  width: 100%;
  min-height: 42px;
  padding: 9px 11px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radii.small};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.ink};
  font-size: 14px;

  &:focus-visible {
    border-color: ${({ theme }) => theme.colors.scarlet};
    outline: 2px solid ${({ theme }) => theme.colors.scarlet};
    outline-offset: 1px;
  }
`;

export const TextField = styled(FieldControl)``;
export const SelectField = styled.select`
  width: 100%;
  min-height: 42px;
  padding: 9px 11px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radii.small};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.ink};
  font-size: 14px;

  &:focus-visible {
    border-color: ${({ theme }) => theme.colors.scarlet};
    outline: 2px solid ${({ theme }) => theme.colors.scarlet};
    outline-offset: 1px;
  }
`;

export const SaveButton = styled.button`
  align-self: flex-start;
  min-height: 42px;
  padding: 0 16px;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.small};
  background: ${({ theme }) => theme.colors.scarlet};
  color: ${({ theme }) => theme.colors.surface};
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.scarletHover};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.ink};
    outline-offset: 2px;
  }
`;

export const ListingsHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 16px;
`;

export const PostLink = styled(Link)`
  color: ${({ theme }) => theme.colors.scarlet};
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const EmptyState = styled.div`
  padding: 28px 16px;
  border: 1px dashed ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radii.small};
  text-align: center;
`;

export const EmptyCopy = styled.p`
  margin: 0 0 14px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 13px;
`;

export const MyListingsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;

  @media (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const ListingTile = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radii.small};
`;

export const DeleteForm = styled.form`
  flex: 0 0 auto;
`;

export const DeleteButton = styled.button`
  min-height: 36px;
  padding: 0 11px;
  border: 1px solid ${({ theme }) => theme.colors.scarlet};
  border-radius: ${({ theme }) => theme.radii.small};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.scarlet};
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.scarletWash};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.scarlet};
    outline-offset: 2px;
  }
`;

export const ItemCategory = styled.span`
  color: ${({ theme }) => theme.colors.muted};
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
`;

export const ItemTitle = styled.p`
  margin: 5px 0 0;
  color: ${({ theme }) => theme.colors.ink};
  font-size: 14px;
  font-weight: 700;
`;

export const ItemPrice = styled.p`
  margin: 6px 0 0;
  color: ${({ theme }) => theme.colors.scarlet};
  font-size: 13px;
  font-weight: 700;
`;
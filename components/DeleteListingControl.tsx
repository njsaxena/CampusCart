"use client";

import type { FormEvent } from "react";
import { DeleteButton, DeleteForm } from "@/components/ProfilePage.styles";

export default function DeleteListingControl({
    listingId,
    listingTitle,
    action,
}: {
    listingId: string;
    listingTitle: string;
    action: (formData: FormData) => Promise<void>;
}) {
    function confirmDelete(event: FormEvent<HTMLFormElement>) {
        if (!window.confirm(`Delete "${listingTitle}"?`)) {
            event.preventDefault();
        }
    }

    return (
        <DeleteForm action={action} onSubmit={confirmDelete}>
            <input type="hidden" name="listingId" value={listingId} />
            <DeleteButton type="submit" aria-label={`Delete ${listingTitle}`}>
                Delete
            </DeleteButton>
        </DeleteForm>
    );
}


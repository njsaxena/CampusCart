// Jayden Park
// Shows sell form to signed in students

import { auth } from "@/auth";
import { redirect } from "next/navigation";
import ListingForm from "@/components/ListingForm";
import { SellMain, SellPageFrame } from "@/components/ListingForm.styles";

export default async function SellPage() {
    const session = await auth();

    // Ensures user is logged in
    if (!session?.user?.email) {
        redirect("/login");
    }

    return (
        <SellPageFrame>
            <SellMain>
                <h1>Sell an item</h1>
                <ListingForm />
            </SellMain>
        </SellPageFrame>
    );
}
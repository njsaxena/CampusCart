//Responsible: Katie Vona
//Authenticated student profile page displaying user info, swap preferences form, and active listings.

import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/models/User";
import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import DeleteListingControl from "@/components/DeleteListingControl";
import {
    AvatarFallback,
    ClassBadge,
    Email,
    EmptyCopy,
    EmptyState,
    FieldLabel,
    FormField,
    FormGrid,
    HeaderSection,
    ItemCategory,
    ItemPrice,
    ItemTitle,
    ListingsHeader,
    ListingsSection,
    ListingTile,
    MyListingsGrid,
    Name,
    NameRow,
    PostLink,
    PreferencesSection,
    ProfileAvatar,
    ProfileForm,
    ProfileIdentity,
    ProfileInfo,
    ProfilePageShell,
    SaveButton,
    SectionDescription,
    SectionTitle,
    SelectField,
    SignOutButton,
    TextField,
    VerifiedBadge,
} from "@/components/ProfilePage.styles";

interface UserListingItem {
    _id: mongoose.Types.ObjectId;
    title: string;
    price: number;
    category?: string;
}
export default async function ProfilePage() {
    // protect route by redirecting unauthenticated users
    const session = await auth();
    if (!session?.user?.email) redirect("/login");

    // fetch student profile details from mongodb
    await connectDB();
    const dbUser = await User.findOne({ email: session.user.email }).lean();

    // query items listed by this student
    const listingsCollection = mongoose.connection.db!.collection<UserListingItem>("listings");
    const myListings = await listingsCollection
        .find({ sellerId: session.user.id })
        .toArray();

    // save updated swap preferences to database
    async function updateProfile(formData: FormData) {
        "use server";
        const gradYear = formData.get("gradYear") as string;
        const meetupSpot = formData.get("meetupSpot") as string;
        const contactHandle = formData.get("contactHandle") as string;

        await connectDB();
        await User.findOneAndUpdate(
            { email: session?.user?.email },
            { gradYear, meetupSpot, contactHandle },
            { upsert: true }
        );
        revalidatePath("/profile");
    }

    async function deleteListing(formData: FormData) {
        "use server";

        const currentSession = await auth();
        const listingId = formData.get("listingId");

        if (!currentSession?.user?.id || typeof listingId !== "string" || !mongoose.Types.ObjectId.isValid(listingId)) {
            return;
        }

        await connectDB();
        // Match both IDs so a user can only delete their own listing.
        await mongoose.connection.collection("listings").deleteOne({
            _id: new mongoose.Types.ObjectId(listingId),
            sellerId: currentSession.user.id,
        });

        revalidatePath("/profile");
        revalidatePath("/");
    }

    return (
        <ProfilePageShell>
            {/* student info header and sign out */}
            <HeaderSection>
                <ProfileIdentity>
                    {session.user.image ? (
                        <ProfileAvatar
                            src={session.user.image}
                            alt={session.user.name || "Student"}
                        />
                    ) : (
                        <AvatarFallback>
                            {session.user.name?.[0] || "B"}
                        </AvatarFallback>
                    )}
                    <ProfileInfo>
                        <NameRow>
                            <Name>{session.user.name}</Name>
                            {dbUser?.gradYear && (
                                <ClassBadge>
                  Class of {dbUser.gradYear}
                                </ClassBadge>
                            )}
                        </NameRow>
                        <Email>{session.user.email}</Email>
                        <VerifiedBadge>
              Verified Account
                        </VerifiedBadge>
                    </ProfileInfo>
                </ProfileIdentity>

                {/* end session and return to login */}
                <form
                    action={async () => {
                        "use server";
                        await signOut({ redirectTo: "/login" });
                    }}
                >
                    <SignOutButton type="submit">
                        Sign Out
                    </SignOutButton>
                </form>
            </HeaderSection>

            {/* form to edit campus meetup spot and contact */}
            <PreferencesSection>
                <SectionTitle>Campus Swap Preferences</SectionTitle>
                <SectionDescription>
                    Let buyers know where on campus you prefer to meet and how to message you.
                </SectionDescription>

                <ProfileForm action={updateProfile}>
                    <FormGrid>
                        <FormField>
                            <FieldLabel htmlFor="gradYear">
                                Graduation Year
                            </FieldLabel>
                            <SelectField
                                id="gradYear"
                                name="gradYear"
                                defaultValue={dbUser?.gradYear || "2027"}
                            >
                                <option value="2026">2026</option>
                                <option value="2027">2027</option>
                                <option value="2028">2028</option>
                                <option value="2029">2029</option>
                                <option value="Grad">Grad Student</option>
                            </SelectField>
                        </FormField>

                        <FormField>
                            <FieldLabel htmlFor="meetupSpot">
                                Preferred Campus Meetup Spot
                            </FieldLabel>
                            <TextField
                                id="meetupSpot"
                                name="meetupSpot"
                                defaultValue={dbUser?.meetupSpot || "Mugar Library"}
                                placeholder="e.g., GSU, Warren Towers, West Campus"
                            />
                        </FormField>
                    </FormGrid>

                    <FormField>
                        <FieldLabel htmlFor="contactHandle">
                            Contact Handle (Instagram, Phone, or Discord)
                        </FieldLabel>
                        <TextField
                            id="contactHandle"
                            name="contactHandle"
                            defaultValue={dbUser?.contactHandle || ""}
                            placeholder="@bu_student or (617) 555-0199"
                        />
                    </FormField>

                    <SaveButton type="submit">
                        Save Profile
                    </SaveButton>
                </ProfileForm>
            </PreferencesSection>

            {/* display items currently listed by user, allow when clicked to move to single view */}
            <ListingsSection>
                <ListingsHeader>
                    <SectionTitle>
                        My Listed Items ({myListings.length})
                    </SectionTitle>
                    <PostLink href="/sell">
                        + Post New Item
                    </PostLink>
                </ListingsHeader>

                {myListings.length === 0 ? (
                    <EmptyState>
                        <EmptyCopy>
                            You haven&apos;t listed any textbooks, caps &amp; gowns, or furniture yet.
                        </EmptyCopy>
                        <Link
                            href="/sell"
                        >
                            List Your First Item
                        </Link>
                    </EmptyState>
                ) : (
                    <MyListingsGrid>
                        {myListings.map((item) => (
                            <ListingTile key={item._id.toString()}>
                                <Link
                                    href={`/listings/${item._id.toString()}`}
                                    style={{ textDecoration: "none", color: "inherit", flex: 1 }}
                                >
                                    <div>
                                        <ItemCategory>
                                            {item.category || "Supplies"}
                                        </ItemCategory>
                                        <ItemTitle>{item.title}</ItemTitle>
                                        <ItemPrice>
                                            ${item.price}
                                        </ItemPrice>
                                    </div>
                                </Link>
                                <DeleteListingControl
                                    listingId={item._id.toString()}
                                    listingTitle={item.title}
                                    action={deleteListing}
                                />
                            </ListingTile>
                        ))}
                    </MyListingsGrid>
                )}
            </ListingsSection>
        </ProfilePageShell>
    );
}
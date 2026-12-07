//Responsible: Katie Vona
// BU-exclusive Google OAuth login page; redirects active sessions and displays access errors.
import { signIn, auth } from "@/auth";
import { redirect } from "next/navigation";
import { AccessDenied, BrandMark, Card, Description, Footnote, GoogleMark, Page, SignInButton, Title } from "@/components/LoginPage.styles";

export default async function LoginPage({
                                            searchParams,
                                        }: {
    searchParams: Promise<{ error?: string }>;
}) {
    // Redirect authenticated users to /profile to prevent duplicate sign-ins
    const session = await auth();
    if (session?.user) redirect("/profile");

    // read error query param if non-bu login failed
    const { error } = await searchParams;

    return (
        // Centered layout framing the login
        <Page>
            <Card>
                <BrandMark>
                    BU
                </BrandMark>
                <Title>
                    Sign in to CampusCart
                </Title>
                <Description>
                    Swap textbooks, caps &amp; gowns, and dorm furniture exclusively with Boston University students.
                </Description>

                {/* display warning if sign in was rejected */}
                {error && (
                    <AccessDenied>
                        <strong>Access Denied:</strong> You must sign in with an official{" "}
                        <code>@bu.edu</code> Google account.
                    </AccessDenied>
                )}

                {/* trigger google oauth flow via server action */}
                <form
                    action={async () => {
                        "use server";
                        await signIn("google", { redirectTo: "/profile" });
                    }}
                >
                    <SignInButton type="submit">
                        <GoogleMark viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
                        </GoogleMark>
                        Continue with BU Google
                    </SignInButton>
                </form>

                {/* eligibility notice*/}
                <Footnote>
                    Only verified @bu.edu email addresses are permitted.
                </Footnote>
            </Card>
        </Page>
    );
}
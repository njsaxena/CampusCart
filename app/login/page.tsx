import { signIn, auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function LoginPage({
                                            searchParams,
                                        }: {
    searchParams: Promise<{ error?: string }>;
}) {
    // send already logged in users straight to profile
    const session = await auth();
    if (session?.user) redirect("/profile");

    // read error query param if non-bu login failed
    const { error } = await searchParams;

    return (
        <main className="min-h-[calc(100vh-73px)] flex items-center justify-center px-4">
            <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-sm border border-neutral-200 text-center">
                <div className="w-12 h-12 bg-red-100 text-red-700 font-bold text-xl rounded-2xl flex items-center justify-center mx-auto mb-4">
                    BU
                </div>
                <h1 className="text-2xl font-bold text-neutral-900 mb-2">
                    Sign in to CampusCart
                </h1>
                <p className="text-sm text-neutral-600 mb-6">
                    Swap textbooks, caps &amp; gowns, and dorm furniture exclusively with Boston University students.
                </p>

                {/* display warning if sign in was rejected */}
                {error && (
                    <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm text-left">
                        <strong>Access Denied:</strong> You must sign in with an official{" "}
                        <code className="font-mono">@bu.edu</code> Google account.
                    </div>
                )}

                {/* trigger google oauth flow via server action */}
                <form
                    action={async () => {
                        "use server";
                        await signIn("google", { redirectTo: "/profile" });
                    }}
                >
                    <button
                        type="submit"
                        className="w-full py-3 px-4 bg-red-700 hover:bg-red-800 text-white font-medium rounded-xl transition flex items-center justify-center gap-3 cursor-pointer"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
                        </svg>
                        Continue with BU Google
                    </button>
                </form>

                <p className="mt-6 text-xs text-neutral-400">
                    Only verified @bu.edu email addresses are permitted.
                </p>
            </div>
        </main>
    );
}
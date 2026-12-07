import Link from "next/link";
import { auth } from "@/auth";

export default async function Navbar() {
    // check current login state
    const session = await auth();

    return (
        <nav className="w-full bg-white border-b border-neutral-200 px-6 py-4">
            <div className="max-w-5xl mx-auto flex items-center justify-between">
                {/* logo */}
                <Link href="/" className="text-xl font-bold text-red-700">
                    CampusCart <span className="text-xs font-normal text-neutral-500"></span>
                </Link>

                {/* navigation links to pages */}
                <div className="flex items-center gap-6 text-sm font-medium text-neutral-700">
                    <Link href="/" className="hover:text-red-700 transition">
                        Browse All
                    </Link>
                    <Link href="/search" className="hover:text-red-700 transition">
                        Search
                    </Link>
                    <Link href="/sell" className="hover:text-red-700 transition">
                        + Sell Item
                    </Link>

                    {/* show profile if logged in or login button if signed out */}
                    {session?.user ? (
                        <Link
                            href="/profile"
                            className="flex items-center gap-2 bg-red-50 text-red-800 px-3 py-1.5 rounded-full hover:bg-red-100 transition"
                        >
                            {session.user.image && (
                                <img
                                    src={session.user.image}
                                    alt="Avatar"
                                    className="w-6 h-6 rounded-full"
                                />
                            )}
                            <span>Profile</span>
                        </Link>
                    ) : (
                        <Link
                            href="/login"
                            className="bg-red-700 text-white px-4 py-1.5 rounded-full hover:bg-red-800 transition"
                        >
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
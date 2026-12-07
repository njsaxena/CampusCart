import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/models/User";
import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import Link from "next/link";

export default async function ProfilePage() {
    // protect route by redirecting unauthenticated users
    const session = await auth();
    if (!session?.user?.email) redirect("/login");

    // fetch student profile details from mongodb
    await connectDB();
    const dbUser = await User.findOne({ email: session.user.email }).lean();

    // query items listed by this student
    const listingsCollection = mongoose.connection.collection("listings");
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

    return (
        <main className="max-w-3xl mx-auto py-10 px-4 space-y-8">
            {/* student info header and sign out */}
            <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 border border-neutral-200 shadow-xs">
                <div className="flex items-center gap-4">
                    {session.user.image ? (
                        <img
                            src={session.user.image}
                            alt={session.user.name || "Student"}
                            className="w-16 h-16 rounded-full border border-neutral-200"
                        />
                    ) : (
                        <div className="w-16 h-16 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold text-xl">
                            {session.user.name?.[0] || "B"}
                        </div>
                    )}
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-2xl font-bold">{session.user.name}</h1>
                            {dbUser?.gradYear && (
                                <span className="text-xs font-medium bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded-md">
                  Class of {dbUser.gradYear}
                </span>
                            )}
                        </div>
                        <p className="text-sm text-neutral-500">{session.user.email}</p>
                        <span className="inline-block mt-1.5 text-xs bg-red-100 text-red-800 px-2.5 py-0.5 rounded-full font-medium">
              Verified Account
            </span>
                    </div>
                </div>

                {/* end session and return to login */}
                <form
                    action={async () => {
                        "use server";
                        await signOut({ redirectTo: "/login" });
                    }}
                >
                    <button
                        type="submit"
                        className="px-4 py-2 text-sm font-medium text-neutral-700 border border-neutral-300 rounded-xl hover:bg-neutral-100 transition cursor-pointer"
                    >
                        Sign Out
                    </button>
                </form>
            </section>

            {/* form to edit campus meetup spot and contact */}
            <section className="bg-white p-6 border border-neutral-200 shadow-xs">
                <h2 className="text-lg font-semibold mb-1">Campus Swap Preferences</h2>
                <p className="text-sm text-neutral-500 mb-5">
                    Let buyers know where on campus you prefer to meet and how to message you.
                </p>

                <form action={updateProfile} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-1">
                                Graduation Year
                            </label>
                            <select
                                name="gradYear"
                                defaultValue={dbUser?.gradYear || "2027"}
                                className="w-full p-2.5 border border-neutral-300 rounded-xl bg-white"
                            >
                                <option value="2026">2026</option>
                                <option value="2027">2027</option>
                                <option value="2028">2028</option>
                                <option value="2029">2029</option>
                                <option value="Grad">Grad Student</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-1">
                                Preferred Campus Meetup Spot
                            </label>
                            <input
                                name="meetupSpot"
                                defaultValue={dbUser?.meetupSpot || "Mugar Library"}
                                placeholder="e.g., GSU, Warren Towers, West Campus"
                                className="w-full p-2.5 border border-neutral-300 rounded-xl"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1">
                            Contact Handle (Instagram, Phone, or Discord)
                        </label>
                        <input
                            name="contactHandle"
                            defaultValue={dbUser?.contactHandle || ""}
                            placeholder="@bu_student or (617) 555-0199"
                            className="w-full p-2.5 border border-neutral-300 rounded-xl"
                        />
                    </div>

                    <button
                        type="submit"
                        className="px-5 py-2.5 bg-red-700 text-white text-sm font-medium rounded-xl hover:bg-red-800 transition cursor-pointer"
                    >
                        Save Profile
                    </button>
                </form>
            </section>

            {/* display items currently listed by user */}
            <section className="bg-white p-6 border border-neutral-200 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">
                        My Listed Items ({myListings.length})
                    </h2>
                    <Link
                        href="/sell"
                        className="text-sm font-medium text-red-700 hover:underline"
                    >
                        + Post New Item
                    </Link>
                </div>

                {myListings.length === 0 ? (
                    <div className="text-center py-8 border border-dashed border-neutral-200 rounded-xl">
                        <p className="text-neutral-500 text-sm mb-3">
                            You haven&apos;t listed any textbooks, caps &amp; gowns, or furniture yet.
                        </p>
                        <Link
                            href="/sell"
                            className="inline-block px-4 py-2 bg-neutral-900 text-white text-xs font-medium rounded-lg hover:bg-neutral-800"
                        >
                            List Your First Item
                        </Link>
                    </div>
                ) : (
                    <div className="grid sm:grid-cols-2 gap-4">
                        {myListings.map((item: any) => (
                            <div
                                key={item._id.toString()}
                                className="p-4 border border-neutral-200 rounded-xl flex justify-between items-start"
                            >
                                <div>
                  <span className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                    {item.category || "Supplies"}
                  </span>
                                    <p className="font-semibold text-neutral-900">{item.title}</p>
                                    <p className="text-sm font-medium text-red-700 mt-1">
                                        ${item.price}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}
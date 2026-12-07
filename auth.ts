import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import clientPromise from "./lib/mongodb";

export const { handlers, auth, signIn, signOut } = NextAuth({
    // store sessions and users in mongodb
    adapter: MongoDBAdapter(clientPromise),
    providers: [
        Google({
            clientId: process.env.AUTH_GOOGLE_ID,
            clientSecret: process.env.AUTH_GOOGLE_SECRET,
            authorization: {
                params: {
                    // hint google to filter for bu accounts
                    hd: "bu.edu",
                    prompt: "select_account",
                },
            },
        }),
    ],
    callbacks: {
        // block any email that does not end with @bu.edu
        async signIn({ profile }) {
            return Boolean(profile?.email?.endsWith("@bu.edu"));
        },
        // attach mongodb user id to active session
        async session({ session, user }) {
            if (session.user) {
                session.user.id = user.id;
            }
            return session;
        },
    },
    pages: {
        // redirect login and auth errors to custom login page
        signIn: "/login",
        error: "/login",
    },
});
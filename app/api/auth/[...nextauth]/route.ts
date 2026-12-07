//Responsible: Katie Vona
//Global NextAuth.js API route handler for CampusCart.
//Exposes NextAuth GET and POST endpoints for authentication lifecycle events.
import { handlers } from "@/auth";

// Delegates sign-in, sign-out, session, and OAuth requests to centralized auth handlers.
export const { GET, POST } = handlers;
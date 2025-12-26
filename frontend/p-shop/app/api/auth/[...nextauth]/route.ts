import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID);

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      id: "google-onetap",
      name: "Google One Tap",
      credentials: {
        credential: { type: "text" },
      },
      async authorize(credentials) {
        const token = credentials?.credential;
        if (!token) throw new Error("No token provided");

        try {
          // 1. Verify the token with Google
          const ticket = await client.verifyIdToken({
            idToken: token,
            audience: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
          });

          const payload = ticket.getPayload();
          if (!payload) return null;

          // 2. Return the REAL user data from Google
          return {
            id: payload.sub,        // Unique Google ID
            name: payload.name,     // Real Name (e.g., "Hamza")
            email: payload.email,   // Real Email
            image: payload.picture, // Profile Picture
          };
        } catch (error) {
          console.error("Google Auth Error:", error);
          return null;
        }
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.user = user;
      return token;
    },
    async session({ session, token }) {
      session.user = token.user as any;
      return session;
    },
  },
});

export { handler as GET, handler as POST };
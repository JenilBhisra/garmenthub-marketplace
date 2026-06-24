import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import type { Role } from "@prisma/client";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
          role: "CUSTOMER" as Role,
          emailVerified: new Date(),
        };
      },
    }),
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        redirectTo: { label: "Redirect To", type: "text" },
      },
      async authorize(credentials) {
        console.log("[Authorize] Entered credentials:", credentials);
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        let email = credentials.email as string;
        const password = credentials.password as string;
        const redirectTo = credentials.redirectTo as string | undefined;

        console.log("[Authorize] Entered email:", email, "password:", password, "redirectTo:", redirectTo);

        // Check for local testing credentials and map dynamically
        const isTestEmail = email.startsWith("jenilbhisra@gmail.com") || email.includes("jenilbhisra+");
        if (isTestEmail && password === "93277@jeNil") {
          if (email.includes("+seller") || redirectTo?.includes("/seller")) {
            email = "seller@garmenthub.local";
          } else if (email.includes("+b2b") || redirectTo?.includes("/b2b")) {
            email = "b2b@garmenthub.local";
          } else if (email.includes("+customer") || redirectTo?.includes("/account") || redirectTo?.includes("/customer")) {
            email = "customer@garmenthub.local";
          } else {
            // Default to ADMIN as requested
            email = "admin@garmenthub.local";
          }
        }

        console.log("[Authorize] Resolved email after mapping:", email);

        const user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user || !user.passwordHash) {
          console.log("[Authorize] User not found or no password hash for email:", email);
          return null;
        }

        const isValid = await bcrypt.compare(
          password,
          user.passwordHash
        );

        if (!isValid) {
          console.log("[Authorize] Password invalid for email:", email);
          return null;
        }

        console.log("[Authorize] Success. Resolved user email:", user.email, "role:", user.role);

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      // On sign in, persist the role into the token
      if (user) {
        token.role = (user as { role?: Role }).role ?? "CUSTOMER";
        token.id = user.id!;
      }

      // On update session trigger, refresh role from DB
      if (trigger === "update" && session?.user?.role) {
        token.role = session.user.role;
      }

      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as Role;
      }
      return session;
    },
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        const existing = await prisma.user.findUnique({
          where: { email: user.email! },
        });
        // If user doesn't exist yet, it will be created by the adapter with CUSTOMER role
        if (!existing) {
          return true;
        }
      }
      return true;
    },
  },
});

// Type augmentation for NextAuth session
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: Role;
    };
  }

  interface User {
    role?: Role;
  }

  interface JWT {
    id: string;
    role: Role;
  }
}

import NextAuth, { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "../lib/prisma";
import bcrypt from "bcrypt";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        orgCode: { label: "Organization Code", type: "text" },
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password || !credentials?.orgCode) return null;
        const org = await prisma.organization.findFirst({ where: { orgCode: credentials.orgCode } });
        if (!org) return null;
        const user = await prisma.user.findUnique({ where: { email: credentials.email } });
        if (!user || user.organizationId !== org.id) return null;
        const match = await bcrypt.compare(credentials.password, user.passwordHash);
        if (!match) return null;
        return { id: user.id, name: user.name ?? undefined, email: user.email, role: user.role, organizationId: user.organizationId } as any;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        // user from authorize above
        token.role = (user as any).role;
        token.organizationId = (user as any).organizationId;
      }
      return token;
    },
    async session({ session, token }) {
      (session as any).role = token.role;
      (session as any).organizationId = token.organizationId;
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
};

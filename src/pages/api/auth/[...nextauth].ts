import { prisma } from "@/server/db";
import NextAuth, { type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { compare } from "bcryptjs";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const email = credentials.email.trim().toLowerCase();

        const user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user) return null;

        const ok = await compare(credentials.password, user.password);
        if (!ok) return null;

      
        return {
          id: user.id,        
          name: user.name,
          email: user.email,
        };
      },
    }),
  ],

  session: { strategy: "jwt" },

  callbacks: {
    async jwt({ token, user }) {
      
      if (user) token.sub = String(user.id);
      return token;
    },

    async session({ session, token }) {
      // token.sub у нас string
      if (session.user && token.sub) {
        // @ts-expect-error 
        session.user.id = token.sub;
      }
      return session;
    },
  },

  debug: true,
};

export default NextAuth(authOptions);
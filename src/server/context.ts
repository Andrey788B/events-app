import { authOptions } from "@/pages/api/auth/[...nextauth]";
import { type inferAsyncReturnType } from "@trpc/server";
import type { CreateNextContextOptions } from "@trpc/server/adapters/next";
import { getServerSession } from "next-auth";
import { prisma } from "./db";

export const createContext = async ({ req, res }: CreateNextContextOptions) => {
  const session = await getServerSession(req, res, authOptions);

  return {
    prisma,
    user: session?.user,
  };
};

export type Context = inferAsyncReturnType<typeof createContext>;
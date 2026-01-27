import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { hash } from "bcryptjs";
import { router, procedure } from "../trpc";

export const authRouter = router({
  register: procedure
    .input(
      z.object({
        name: z.string().min(2, "Минимум 2 символа"),
        email: z.string().email("Неверный email"),
        password: z.string().min(6, "Минимум 6 символов"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const exists = await ctx.prisma.user.findUnique({
        where: { email: input.email },
      });

      if (exists) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Пользователь уже существует",
        });
      }

      const passwordHash = await hash(input.password, 10);

      return ctx.prisma.user.create({
        data: {
          name: input.name,
          email: input.email,
          password: passwordHash,
        },
      });
    }),
});
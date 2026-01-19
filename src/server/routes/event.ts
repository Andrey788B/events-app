import {
  CreateEventSchema,
  JoinEventSchema,
  LeaveEventSchema,
  UpdateEventSchema,
} from "@/shared/api";
import { prisma } from "../db";
import { isAuth, procedure, router } from "../trpc";
import { TRPCError } from "@trpc/server";
import { z } from "zod";

export const eventRouter = router({
  findMany: procedure.query(async ({ ctx: { user } }) => {
    const events = await prisma.event.findMany({
      include: {
        participations: true,
      },
    });

    return events.map(({ participations, ...event }) => ({
      ...event,
      isJoined: participations.some(({ userId }) => userId === user?.id),
    }));
  }),
  findUnique: procedure
    .input(
      z.object({
        id: z.number(),
      })
    )
    .use(isAuth)
    .query(async ({ input, ctx: { user } }) => {
      const event = await prisma.event.findUnique({
        where: input,
        select: {
          title: true,
          description: true,
          date: true,
          authorId: true,
          participations: {
            select: {
              userId: true,
              user: {
                select: {
                  name: true,
                },
              },
            },
          },
        },
      });

      if (!event) {
        return null;
      }

      return {
        ...event,
        isJoined: event.participations.some(({ userId }) => userId === user.id),
        isAuthor: event.authorId === user.id,
      };
    }),
  create: procedure
    .input(CreateEventSchema)
    .use(isAuth)
    .mutation(({ input, ctx: { user } }) => {
      return prisma.event.create({
        data: {
          authorId: user.id,
          ...input,
        },
      });
    }),
  join: procedure
    .input(JoinEventSchema)
    .use(isAuth)
    .mutation(({ input, ctx: { user } }) => {
      return prisma.participation.create({
        data: {
          eventId: input.id,
          userId: user.id,
        },
      });
    }),

  leave: procedure
    .input(LeaveEventSchema)
    .use(isAuth)
    .mutation(async ({ input, ctx: { user } }) => {
      // If participation doesn't exist, Prisma will throw - that's OK to surface as NOT_FOUND
      try {
        return await prisma.participation.delete({
          where: {
            userId_eventId: {
              userId: user.id,
              eventId: input.id,
            },
          },
        });
      } catch {
        throw new TRPCError({ code: "NOT_FOUND" });
      }
    }),

  update: procedure
    .input(UpdateEventSchema)
    .use(isAuth)
    .mutation(async ({ input, ctx: { user } }) => {
      const { id, ...data } = input;

      const event = await prisma.event.findUnique({
        where: { id },
        select: { authorId: true },
      });

      if (!event) {
        throw new TRPCError({ code: "NOT_FOUND" });
      }

      if (event.authorId !== user.id) {
        throw new TRPCError({ code: "FORBIDDEN" });
      }

      return prisma.event.update({
        where: { id },
        data,
      });
    }),
});

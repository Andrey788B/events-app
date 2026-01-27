import { EventCard } from "@/entities/event";
import { JoinEventButton } from "@/features/join-event";
import { LeaveEventButton } from "@/features/leave-event";
import { trpc } from "@/shared/api";
import { useSession } from "next-auth/react";

export default function Home() {
  const { data, refetch } = trpc.event.findMany.useQuery();
  const session = useSession();

  return (
    <ul>
      {data?.map((event) => (
        <li key={event.id} className="mb-6">
          <EventCard
            {...event}
            action={
              session.status === "authenticated" ? (
                event.isJoined ? (
                  <LeaveEventButton eventId={event.id} onSuccess={refetch} />
                ) : (
                  <JoinEventButton eventId={event.id} onSuccess={refetch} />
                )
              ) : null
            }
          />
        </li>
      ))}
    </ul>
  );
}

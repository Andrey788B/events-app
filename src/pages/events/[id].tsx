import { EventDetail } from "@/entities/event";
import { JoinEventButton } from "@/features/join-event";
import { LeaveEventButton } from "@/features/leave-event";
import { trpc } from "@/shared/api";
import { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function Event() {
  const router = useRouter();
  const session = useSession();

  const id = Number(router.query.id);

  const { data, isLoading, refetch } = trpc.event.findUnique.useQuery(
    { id },
    { enabled: Number.isFinite(id) }
  );

  if (isLoading) {
    return "Loading...";
  }

  if (session.status === "unauthenticated") {
    return "Forbidden";
  }

  if (!data) {
    return "No data";
  }

  return (
    <div>
      <div className="flex items-start justify-between mb-6">
        <div />
        <div className="flex gap-3">
          {data.isAuthor && (
            <Link
              href={`/events/${id}/edit`}
              className="h-10 px-6 font-semibold rounded-md bg-blue-600 text-white leading-10"
            >
              Редактировать событие
            </Link>
          )}
          {data.isJoined ? (
            <LeaveEventButton eventId={id} onSuccess={refetch} />
          ) : (
            <JoinEventButton eventId={id} onSuccess={refetch} />
          )}
        </div>
      </div>
      <EventDetail {...data} />
    </div>
  );
}

import { CreateEventForm } from "@/features/create-event";
import { trpc, UpdateEventSchema } from "@/shared/api";
import { useRouter } from "next/router";

export default function EditEvent() {
  const router = useRouter();
  const id = Number(router.query.id);

  const { data, isLoading } = trpc.event.findUnique.useQuery(
    { id },
    { enabled: Number.isFinite(id) }
  );

  const { mutate, isLoading: isSaving } = trpc.event.update.useMutation({
    onSuccess: () => {
      router.push(`/events/${id}`);
    },
  });

  if (isLoading) {
    return "Loading...";
  }

  if (!data) {
    return "No data";
  }

  if (!data.isAuthor) {
    return "Forbidden";
  }

  const handleSubmit = (formData: Omit<UpdateEventSchema, "id">) => {
    mutate({ id, ...formData });
  };

  return (
    <CreateEventForm
      onSubmit={handleSubmit}
      defaultValues={{
        title: data.title,
        description: data.description ?? "",
        date: data.date,
      }}
      submitText={isSaving ? "Обновляем..." : "Обновить"}
      onCancel={() => router.push(`/events/${id}`)}
    />
  );
}

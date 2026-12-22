import { notFound } from "next/navigation";

export default async function VideoViewer({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  return (
    <div className="relative h-full w-full bg-black">
      <iframe
        key={id}
        src={`https://vidy.st/movie/${id}`}
        title={`Movie player ${id}`}
        className="h-full w-full border-0"
        allowFullScreen
        allow="encrypted-media; fullscreen"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
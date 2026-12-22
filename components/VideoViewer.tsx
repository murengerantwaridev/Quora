export default async function VideoViewer({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <iframe
      src={`https://vidy.st/movie/${id}`}
      width="100%"
      height="100%"
      allowFullScreen
      allow="encrypted-media; autoplay *; fullscreen *"
    ></iframe>
  );
}

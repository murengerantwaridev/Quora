export default async function VideoViewer({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <iframe
      src={`https://cinesrc.st/embed/movie/${id}`}
      width="100%"
      height="100%"
      allowFullScreen
      allow="autoplay; fullscreen; picture-in-picture"
    />
  );
}

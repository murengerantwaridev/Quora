export default async function VideoViewer({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <iframe
      src="https://vidcore.org/embed/movie/533535"
      width="100%"
      height="100%"
      frameBorder="0"
      allowFullScreen
      allow="autoplay; encrypted-media"
    ></iframe>
  );
}

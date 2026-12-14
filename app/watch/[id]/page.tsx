import VideoViewer from "@/components/VideoViewer";
import { Suspense } from "react";

export default async function WatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <section className="w-screen h-screen">
      <Suspense>
        <VideoViewer params={params} />
      </Suspense>
    </section>
  );
}

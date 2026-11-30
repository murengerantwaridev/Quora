import Image from "next/image";
function divideArray<T>(array: T[], size: number) {
  const chucks = [];
  for (let i = 0; i < array.length; i += size) {
    chucks.push(array.slice(i, i + size));
  }
  return chucks;
}
export default async function MovieCoursel() {
  const res = await fetch("https://jsonplaceholder.typicode.com/photos", {
    cache: "force-cache",
  });
  const json = await res.json();
  json.slice(0, 5);
  console.log(json);

  return (
    <section className="w-full h-screen bg-black">
      {json.map(
        (photo: {
          albumId: number;
          id: number;
          thumbnailUrl: string;
          title: string;
          url: string;
        }) => {
          if (!photo) {
            return;
          }
          return (
            <Image
              key={photo.id}
              width={500}
              height={500}
              className="w-screen"
              src={photo.url}
              alt="image"
            />
          );
        },
      )}
    </section>
  );
}

import { prisma } from "@/lib/prisma";

export default async function GalleryPage() {
  const media = await prisma.media.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-8">Media Gallery</h1>

      <div className="grid grid-cols-3 gap-6">
        {media.map((item) => (
          <img
            key={item.id}
            src={item.url}
            alt="Media"
            className="rounded-lg"
          />
        ))}
      </div>
    </div>
  );
}

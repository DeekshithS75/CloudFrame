import { prisma } from "@/lib/prisma";

export async function GET(req, context) {
  const params = await context.params;

  const media = await prisma.media.findUnique({
    where: {
      id: params.id,
    },
  });

  return Response.json(media);
}

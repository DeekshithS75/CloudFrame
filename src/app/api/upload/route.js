import { prisma } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

export async function POST(req) {
  try {
    const user = await currentUser();

    if (!user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();

    const dbUser = await prisma.user.findUnique({
      where: {
        clerkId: user.id,
      },
    });

    const media = await prisma.media.create({
      data: {
        url: body.url,
        publicId: body.publicId,
        userId: dbUser.id,
      },
    });

    return Response.json(media);
  } catch (error) {
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}

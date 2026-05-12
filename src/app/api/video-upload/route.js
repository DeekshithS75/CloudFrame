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

    const video = await prisma.video.create({
      data: {
        url: body.url,
        publicId: body.publicId,
        userId: dbUser.id,
      },
    });

    return Response.json(video);
  } catch (error) {
    console.log(error);

    return Response.json({ error: "Upload failed" }, { status: 500 });
  }
}

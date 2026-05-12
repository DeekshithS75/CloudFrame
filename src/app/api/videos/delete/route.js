import { prisma } from "@/lib/prisma";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(req) {
  try {
    const body = await req.json();

    // Delete from Cloudinary - Specify resource_type as 'video'
    await cloudinary.uploader.destroy(body.publicId, { resource_type: "video" });

    // Delete from Database
    await prisma.video.delete({
      where: {
        id: body.id,
      },
    });

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.error("Video delete error:", error);
    return Response.json({ error: "Delete failed" }, { status: 500 });
  }
}

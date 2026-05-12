"use client";

import { CldUploadWidget } from "next-cloudinary";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function VideosPage() {
  const [videos, setVideos] = useState([]);

  async function fetchVideos() {
    const response = await fetch("/api/videos");
    const data = await response.json();

    setVideos(data);
  }

  useEffect(() => {
    fetchVideos();
  }, []);

  async function handleUpload(result) {
    const url = result.info.secure_url;
    const publicId = result.info.public_id;

    await fetch("/api/video-upload", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        url,
        publicId,
      }),
    });

    fetchVideos();
  }

  return (
    <div className="p-10">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">Video Studio</h1>

        <CldUploadWidget
          uploadPreset="cloudframe"
          options={{
            resourceType: "video",
          }}
          onSuccess={handleUpload}
        >
          {({ open }) => (
            <button
              onClick={() => open()}
              className="px-5 py-2 bg-purple-600 text-white rounded-lg"
            >
              Upload Video
            </button>
          )}
        </CldUploadWidget>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {videos.map((video) => (
          <div key={video.id} className="border rounded-xl p-4">
            <video controls className="rounded-lg mb-4">
              <source src={video.url} type="video/mp4" />
            </video>

            <div className="flex flex-col gap-3">
              <a href={video.url} download target="_blank">
                <button className="w-full py-2 bg-blue-600 text-white rounded-lg">
                  Download
                </button>
              </a>

              <button
                onClick={async () => {
                  await fetch("/api/videos/delete", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                      id: video.id,
                      publicId: video.publicId,
                    }),
                  });

                  fetchVideos();
                }}
                className="w-full py-2 bg-red-600 text-white rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

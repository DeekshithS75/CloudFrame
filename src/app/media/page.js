"use client";

import { CldUploadWidget } from "next-cloudinary";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function MediaPage() {
  const [media, setMedia] = useState([]);

  async function fetchMedia() {
    const response = await fetch("/api/media");
    const data = await response.json();

    setMedia(data);
  }

  useEffect(() => {
    fetchMedia();
  }, []);

  async function handleUpload(result) {
    const url = result.info.secure_url;
    const publicId = result.info.public_id;

    await fetch("/api/upload", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        url,
        publicId,
      }),
    });

    fetchMedia();
  }

  return (
    <div className="p-10">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">Media Library</h1>

        <CldUploadWidget uploadPreset="cloudframe" onSuccess={handleUpload}>
          {({ open }) => (
            <button
              onClick={() => open()}
              className="px-5 py-2 bg-purple-600 text-white rounded-lg shadow"
            >
              Upload Media
            </button>
          )}
        </CldUploadWidget>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {media.map((item) => (
          <div key={item.id} className="border rounded-xl p-4">
            <img src={item.url} alt="Media" className="rounded-lg mb-4" />

            <div className="flex flex-col gap-3">
              <Link href={`/editor/${item.id}`}>
                <button className="w-full py-2 bg-black text-white rounded-lg">
                  Edit
                </button>
              </Link>

              <a href={item.url} download target="_blank">
                <button className="w-full py-2 bg-blue-600 text-white rounded-lg">
                  Download
                </button>
              </a>

              <button
                onClick={async () => {
                  await fetch("/api/media/delete", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                      id: item.id,
                      publicId: item.publicId,
                    }),
                  });

                  fetchMedia();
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

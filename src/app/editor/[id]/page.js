"use client";

import { use, useEffect, useState } from "react";

export default function EditorPage({ params }) {
  const resolvedParams = use(params);

  const [media, setMedia] = useState(null);
  const [transform, setTransform] = useState("youtube");

  useEffect(() => {
    fetchMedia();
  }, []);

  async function fetchMedia() {
    const response = await fetch(`/api/media/${resolvedParams.id}`);

    const data = await response.json();

    setMedia(data);
  }

  if (!media) {
    return <div className="p-10">Loading...</div>;
  }

  const transformations = {
    youtube: "w_1280,h_720,c_fill",
    instagram: "w_1080,h_1080,c_fill",
    twitter: "w_1600,h_900,c_fill",
  };

  const transformedUrl = media.url.replace(
    "/upload/",
    `/upload/${transformations[transform]}/`,
  );

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-10">Media Editor</h1>

      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setTransform("youtube")}
          className="px-5 py-2 bg-red-600 text-white rounded-lg"
        >
          YouTube Thumbnail
        </button>

        <button
          onClick={() => setTransform("instagram")}
          className="px-5 py-2 bg-pink-600 text-white rounded-lg"
        >
          Instagram Post
        </button>

        <button
          onClick={() => setTransform("twitter")}
          className="px-5 py-2 bg-blue-600 text-white rounded-lg"
        >
          Twitter Post
        </button>
      </div>

      <img
        src={transformedUrl}
        alt="Transformed"
        className="rounded-xl max-w-4xl"
      />

      <a href={transformedUrl} download target="_blank">
        <button className="mt-8 px-5 py-2 bg-black text-white rounded-lg">
          Download Image
        </button>
      </a>
    </div>
  );
}

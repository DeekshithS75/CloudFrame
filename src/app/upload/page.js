"use client";

import { CldUploadWidget } from "next-cloudinary";
import { useState } from "react";

export default function UploadPage() {
  const [imageUrl, setImageUrl] = useState("");

  async function handleUpload(result) {
    const url = result.info.secure_url;
    const publicId = result.info.public_id;

    setImageUrl(url);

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
  }

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-6">Upload Image</h1>

      <CldUploadWidget uploadPreset="cloudframe" onSuccess={handleUpload}>
        {({ open }) => (
          <button
            onClick={() => open()}
            className="px-5 py-2 bg-purple-600 text-white rounded-lg"
          >
            Upload Image
          </button>
        )}
      </CldUploadWidget>

      {imageUrl && (
        <img src={imageUrl} alt="Uploaded" className="w-96 rounded-lg mt-6" />
      )}
    </div>
  );
}

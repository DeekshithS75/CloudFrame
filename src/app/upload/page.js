"use client";

import { CldUploadWidget } from "next-cloudinary";
import { useState } from "react";

export default function UploadPage() {
  const [imageUrl, setImageUrl] = useState("");

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-6">Upload Image</h1>

      <CldUploadWidget
        uploadPreset="cloudframe"
        onSuccess={(result) => {
          setImageUrl(result.info.secure_url);
        }}
      >
        {({ open }) => {
          return (
            <button
              onClick={() => open()}
              className="px-5 py-2 bg-purple-600 text-white rounded-lg"
            >
              Upload Image
            </button>
          );
        }}
      </CldUploadWidget>

      {imageUrl && (
        <img src={imageUrl} alt="Uploaded" className="mt-6 w-96 rounded-lg" />
      )}
    </div>
  );
}

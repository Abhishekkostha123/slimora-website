"use client";

import React, { useRef, useState, useMemo, useEffect } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";

// Dynamic import for Jodit editor
const JoditEditor = dynamic(() => import("jodit-react"), {
  ssr: false,
  loading: () => <p className="text-center py-10">Loading Editor...</p>,
});

export default function EditorForm() {
  const router = useRouter();
  const editor = useRef(null);

  const [title, setTitle] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [featuredImage, setFeaturedImage] = useState(null);
  const [content, setContent] = useState("");
  const [loadingEditor, setLoadingEditor] = useState(true);
  const [loadingSubmit, setLoadingSubmit] = useState(false);

  // Jodit config
  const config = useMemo(
    () => ({
      placeholder: "Write something...",
      uploader: {
        insertImageAsBase64URI: true,
      },
    }),
    []
  );

  useEffect(() => {
    setLoadingEditor(false);
  }, []);

  // Handle featured image upload
  const handleFeaturedImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoadingSubmit(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      setFeaturedImage({ url: data.url, public_id: data.public_id || "" });
    } catch (err) {
      alert("Image upload failed!");
    }

    setLoadingSubmit(false);
  };

  // Extract base64 images from content
  const extractBase64Images = (html) => {
    const regex = /<img[^>]+src="(data:image\/[^">]+)"/g;
    return [...html.matchAll(regex)].map((m) => m[1]);
  };

  // Upload base64 image to Cloudinary
  const uploadToCloudinary = async (base64) => {
    try {
      const res = await fetch("/api/upload-base64", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64 }),
      });
      const data = await res.json();
      return data.url;
    } catch (err) {
      return base64; // fallback to original
    }
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!title || !content) {
      alert("Title and Content are required!");
      return;
    }

    setLoadingSubmit(true);

    let html = content;

    // Replace base64 images with cloud URLs
    const images = extractBase64Images(html);
    for (let base64 of images) {
      const cloudURL = await uploadToCloudinary(base64);
      html = html.replaceAll(base64, cloudURL);
    }

    try {
      const res = await fetch("/api/blog/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          metaTitle,
          metaDescription,
          featuredImage,
          content: html,
        }),
      });
      const data = await res.json();
      
      if (data.success) {
        alert("Blog saved successfully!");
        router.push("/blog"); // ✅ Redirect to /blog after success
      } else {
        alert("Error: " + data.error);
      }
    } catch (err) {
      alert("Failed to save blog!");
    }

    setLoadingSubmit(false);
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white rounded-2xl shadow">
      <h1 className="text-3xl font-bold mb-6">Create Blog</h1>

      {/* Blog Title */}
      <input
        type="text"
        placeholder="Blog Title"
        className="w-full p-3 border rounded-lg mb-4"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

{/* Meta Title */}
<div className="mb-4">
  <input
    type="text"
    placeholder="Meta Title (50-60 characters)"
    className={`w-full p-3 border rounded-lg ${
      metaTitle.length > 60 ? "border-red-500" : "border-gray-300"
    }`}
    value={metaTitle}
    onChange={(e) => setMetaTitle(e.target.value)}
  />
  <p
    className={`text-sm mt-1 ${
      metaTitle.length > 60 ? "text-red-600" : "text-gray-500"
    }`}
  >
    {metaTitle.length}/60 characters
    {metaTitle.length > 60 && " - Exceeded maximum limit!"}
  </p>
</div>

{/* Meta Description */}
<div className="mb-4">
  <textarea
    placeholder="Meta Description (130-150 characters)"
    className={`w-full p-3 border rounded-lg ${
      metaDescription.length > 150 ? "border-red-500" : "border-gray-300"
    }`}
    value={metaDescription}
    onChange={(e) => setMetaDescription(e.target.value)}
  />
  <p
    className={`text-sm mt-1 ${
      metaDescription.length > 150 ? "text-red-600" : "text-gray-500"
    }`}
  >
    {metaDescription.length}/150 characters
    {metaDescription.length > 150 && " - Exceeded maximum limit!"}
  </p>
</div>

      {/* Featured Image */}
      <div className="mb-4">
        <label className="block mb-2 font-medium">Featured Image</label>
        <input type="file" onChange={handleFeaturedImage} />
        {featuredImage && (
          <img
            src={featuredImage.url}
            alt="Featured"
            className="mt-3 w-full max-h-80 object-contain rounded-lg"
          />
        )}
      </div>

      {/* Editor */}
      <div className="mb-6">
        {loadingEditor ? (
          <p className="text-center py-10">Loading Editor...</p>
        ) : (
          <JoditEditor ref={editor} value={content} config={config} onChange={setContent} />
        )}
      </div>

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={loadingSubmit}
        className={`px-6 py-3 rounded-xl text-white transition ${
          loadingSubmit
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-emerald-600 hover:bg-emerald-700"
        }`}
      >
        {loadingSubmit ? "Submitting..." : "Submit Blog"}
      </button>
    </div>
  );
}

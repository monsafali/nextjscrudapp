"use client";

import { useState } from "react";
import { updatePost } from "@/actions/post.action";
import toast from "react-hot-toast";

const UpdatePost = ({ post, onUpdate }: any) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    setLoading(true);

    const res = await updatePost(post.id, content, title);

    if (res.success) {
      toast.success("Post updated!");
      setIsEditing(false);
      onUpdate(); // refresh posts
    } else {
      toast.error(res.error ?? "Failed to update post");
    }

    setLoading(false);
  };

  if (!isEditing) {
    return (
      <button
        onClick={() => setIsEditing(true)}
        className="bg-yellow-500 text-white px-3 py-1 rounded"
      >
        Edit
      </button>
    );
  }

  return (
    <div className="mt-3 space-y-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <div className="flex gap-2">
        <button
          onClick={handleUpdate}
          disabled={loading}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Save
        </button>

        <button
          onClick={() => setIsEditing(false)}
          className="bg-gray-400 text-white px-3 py-1 rounded"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default UpdatePost;

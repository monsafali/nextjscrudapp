"use client";

import { useUser } from "@clerk/nextjs";

import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { createPost } from "@/actions/post.action";

import toast from "react-hot-toast";

const CreatePost = () => {
  const { user } = useUser();
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");
  const [published, setIsPublished] = useState(false);

  const handleSubmit = async () => {
    if (!content.trim() || !title.trim()) return;

    setIsPublished(true);
    try {
      await createPost(content, title);
      setContent("");
      setTitle("");
      setIsPublished(false);
      toast.success("Post created successfully!");
    } catch (error) {
      console.error("Error creating post:", error);
      toast.error("Failed to create post. Please try again.");
      setIsPublished(false);
    }
  };

  return (
    <Card>
      {user && (
        <CardContent className="text-sm text-muted-foreground">
          <p>Posting as {user.firstName}</p>
        </CardContent>
      )}
      <CardContent>
        <div>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md mb-4"
          />
        </div>
        <div>
          <textarea
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md mb-4"
            rows={4}
          />
        </div>
        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
        >
          Post
        </button>
      </CardContent>
    </Card>
  );
};

export default CreatePost;

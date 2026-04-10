"use client";

import { useEffect, useState } from "react";
import { getPosts, deletePost } from "@/actions/post.action";


import toast from "react-hot-toast";
import UpdatePost from "./UpdatePost";



const PostList = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    const res = await getPosts();
    if (res.success) {
      setPosts(res.posts ?? []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: number) => {
    const res = await deletePost(id);
    if (res.success) {
      toast.success("Post deleted");
      fetchPosts(); // refresh list
    } else {
      toast.error(res.error ?? "An error occurred");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <div key={post.id} className="border p-4 rounded-md">
          <h3 className="text-lg font-semibold">{post.title}</h3>
          <p className="text-gray-600">{post.content}</p>

          <div className="flex gap-3 mt-3">
            <UpdatePost post={post} onUpdate={fetchPosts} />

            <button
              onClick={() => handleDelete(post.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PostList;

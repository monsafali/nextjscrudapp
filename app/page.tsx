

import CreatePost from "@/components/CreatePost";
import Sidebar from "@/components/Sidebar";
import PostList from "@/components/PostList";
import { currentUser } from "@clerk/nextjs/server";

export default async function Home() {
  const user = await currentUser();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
      
      <div className="lg:col-span-6">
        {user && <CreatePost />}

        <h2 className="text-2xl font-semibold my-4">Posts</h2>

        <PostList />
      </div>

      <div className="hidden lg:block lg:col-span-4">
        who to follow
      </div>

    </div>
  );
}
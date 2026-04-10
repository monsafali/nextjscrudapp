"use server"

import db from "@/lib/prisma";
import { getDBUserId } from "@/actions/user.actions";
import { revalidatePath } from "next/cache";

export async function createPost(content: string, title: string) {
 try {
       const userId = await getDBUserId();
       if (!userId) throw new Error("User not authenticated");
       const post = await db.post.create({
         data: {
           content,
           title,
           authorId: userId,
         },
       });
       revalidatePath("/");
       return { success: true, post };
 } catch (error) {
     console.error("Error creating post:", error);
        return { success: false, error: "Failed to create post" };
    
 }

}

export async function getPosts() {
    try {
        const posts = await db.post.findMany({
            orderBy: {
                createdAt: "desc"
            },
            include: {
                author: true
            }
        });
        return { success: true, posts };
    } catch (error) {
        console.error("Error fetching posts:", error);
        return { success: false, error: "Failed to fetch posts" };
    }
}


export async function getPostById(postId: number) {
    try {
        const post = await db.post.findUnique({
            where: { id: postId },
            include: { author: true }
        });
        if (!post) {
            return { success: false, error: "Post not found" };
        }
        return { success: true, post };
    } catch (error) {
        console.error("Error fetching post:", error);
        return { success: false, error: "Failed to fetch post" };
    }
}



export async function updatePost(postId: number, content: string, title: string) {
    try {
        const userId = await getDBUserId();
        if (!userId) throw new Error("User not authenticated");
        
        const post = await db.post.findUnique({
            where: { id: postId }
        });
        
        if (!post) {
            return { success: false, error: "Post not found" };
        }
        
        if (post.authorId !== userId) {
            return { success: false, error: "Unauthorized" };
        }
        
        const updatedPost = await db.post.update({
            where: { id: postId },
            data: { content, title }
        });
        
        revalidatePath("/");
        return { success: true, post: updatedPost };
    } catch (error) {
        console.error("Error updating post:", error);
        return { success: false, error: "Failed to update post" };
    }
}


export async function deletePost(postId: number) {
    try {
        const userId = await getDBUserId();
        if (!userId) throw new Error("User not authenticated");
        
        const post = await db.post.findUnique({
            where: { id: postId }
        });
        
        if (!post) {
            return { success: false, error: "Post not found" };
        }
        
        if (post.authorId !== userId) {
            return { success: false, error: "Unauthorized" };
        }
        
        await db.post.delete({
            where: { id: postId }
        });
        
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Error deleting post:", error);
        return { success: false, error: "Failed to delete post" };
    }
}




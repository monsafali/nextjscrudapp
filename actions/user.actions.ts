"use server"

import db from "@/lib/prisma";
import { auth, currentUser } from "@clerk/nextjs/server";


export const Syncuser = async () => {
  
    try {
        const { userId } = await auth()
        const user = await currentUser()
        if (!user || !userId) return
        // check if user exists
        const existingUser = await db.user.findUnique({
            where: {
                clerkId: userId
            }
        })
        if (existingUser) return existingUser

        const dbUse = await db.user.create({
            data: {
                clerkId: userId,
                email: user.emailAddresses[0].emailAddress,
                name: user.firstName || "Unknown",
                
            }
        })
        return dbUse
  
    } catch (error) {
        console.error("Error syncing user:", error)
        throw new Error("Failed to sync user")
        
    }


}


export async function getUserbyClerkId(clerkId: string) {
    return db.user.findUnique({
        where: {
            clerkId: clerkId
        }
    })

}



export async function getDBUserId() {
    const { userId:clerkId } = await auth()
    if (!clerkId) throw new Error("User not authenticated")
    const dbUser = await db.user.findUnique({
      where: {
        clerkId: clerkId,
      },
    });
    return dbUser?.id || null
    
}
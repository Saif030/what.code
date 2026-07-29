"use server"
import { db } from "@/lib/db"
import { currentUser } from "@clerk/nextjs/server"

export async function onBoardUser(){
    try{
        const user = await currentUser()
        if(!user){
            return {
                success: false,
                message: "User not found"
            }
        }

        const {id, emailAddresses,firstName,lastName,imageUrl} = user
        // TODO: Implement onboarding logic
        const newUser = await db.user.upsert({
            where: {
                clerkId: id
            },
            update: {
                name: `${firstName || ''} ${lastName || ''}`.trim() || 'User',
                email: emailAddresses[0].emailAddress || null,
                firstName: firstName || null,
                lastName: lastName || null,
                imageUrl: imageUrl || null
            },
            create: {
                clerkId: id,
                name: `${firstName || ''} ${lastName || ''}`.trim() || 'User',
                email: emailAddresses[0].emailAddress || null,
                firstName: firstName || null,
                lastName: lastName || null,
                imageUrl: imageUrl || null
            }
        })

        return {
            success: true,
            data: newUser,
            message: "User onboarded successfully"
        }

    }catch(error){
        console.error("Error onboarding user:", error)
        return {
            success: false,
            message: "Error onboarding user"
        }
    }
}
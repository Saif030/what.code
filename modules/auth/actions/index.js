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

export async function UserRole(){
    try{
        const user = await currentUser()
        if(!user){
            return {
                success: false,
                message: "User not found"
            }
        }

        const {id} = user
        // TODO: Implement role check logic
        const userRole = await db.user.findUnique({
            where: {
                clerkId: id
            },
            select: {
                role: true
            }
        })

        return {
            success: true,
            data: userRole,
            message: "User role checked successfully"
        }

    }catch(error){
        console.error("Error checking user role:", error)
        return {
            success: false,
            message: "Error checking user role"
        }
    }
}
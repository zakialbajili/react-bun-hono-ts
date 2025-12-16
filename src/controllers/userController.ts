import type { Context } from "hono";
import prisma from "../../prisma/client";
import type { UserCreateRequest, UserUpdaterequest } from "../types/user";
export const getUsers = async(c:Context)=>{
    try {
        const users = await prisma.user.findMany({
            select:{
                id:true,
                name:true,
                username:true,
                email:true,
                createdAt:true,
                updatedAt:true
            },
            orderBy:{
                id:'desc'
            }
        })
        return c.json({
            success:true,
            message: "List Data Users!",
            data:users
        }, 200)
    } catch (error) {
        console.error(`Error when getting users: ${error}`);
        return c.json({
            success:false,
            message: "Internal Server Error!"
        }, 500)
    }
}
export const createUser = async(c:Context)=>{
    try {
        const { name, username, email, password} = c.get('validatedBody') as UserCreateRequest
        const existing = await prisma.user.findFirst({
            where:{
                OR:[{username}, {email}]
            },
            select:{id:true, username:true, email:true}
        })
        if(existing){
            const conflictField = existing.username === username ? 'username' : 'email';
            return c.json({
                success:false,
                message: `The ${conflictField} is already in use!`,
                errors:{ [conflictField]: `${conflictField} already taken` }
            }, 409)
        }
        const hashedPassword = await Bun.password.hash(password);
        const user = await prisma.user.create({
            data:{name, username, email, password:hashedPassword},
            select:{
                id:true,
                name:true,
                username:true,
                email:true,
                createdAt:true,
                updatedAt:true
            }
        })
        return c.json({
            success:true,
            message: "User created successfully!",
            data:user
        }, 201)
    } catch (error) {
        console.error(`Error when creating user: ${error}`);
        return c.json({
            success:false,
            message: "Internal Server Error!"
        }, 500)
    }
}
export const getUserById = async(c:Context)=>{
    try {
        const userId = c.req.param("id");
        const user = await prisma.user.findUnique({
            where:{id: Number(userId)},
            select:{
                id:true,
                name:true,
                username:true,
                email:true,
                createdAt:true,
                updatedAt:true
            }
        })
        if(!user){
            return c.json({
                success:false,
                message: "User not found!"
            }, 404)
        }
        return c.json({
            success:true,
            message: "User data retrieved successfully!",
            data:user
        }, 200)
    } catch (error) {
        console.error(`Error when getting user by ID: ${error}`);
        return c.json({
            success:false,
            message: "Internal Server Error!"
        }, 500)
    }
}
export const updateUser = async(c:Context)=>{
    try {
        const userId = c.req.param("id");
        const user = await prisma.user.findUnique({
            where:{id: Number(userId)}
        })
        if(!user){
            return c.json({
                success:false,
                message: "User not found!"
            }, 404)
        }
        const { name, username, email, password} = c.get('validatedBody') as UserUpdaterequest
        const existing = await prisma.user.findFirst({
            where:{
                OR:[{username}, {email}]
            },
            select:{id:true, username:true, email:true}
        })
        if(existing){
            const conflictField = existing.username === username ? 'username' : 'email';
            return c.json({
                success:false,
                message: `The ${conflictField} is already in use!`,
                errors:{ [conflictField]: `${conflictField} already taken` }
            }, 409)
        }
        const updatedUser = await prisma.user.update({
            where:{id: Number(userId)},
            data:{name, username, email, password: password ? await Bun.password.hash(password) : user.password},
            select:{
                id:true,
                name:true,
                username:true,
                email:true,
                createdAt:true,
                updatedAt:true
            }
        })
        return c.json({
            success:true,
            message: "User updated successfully!",
            data:updatedUser
        }, 200)
    } catch (error) {
        console.error(`Error when updating user: ${error}`);
        return c.json({
            success:false,
            message: "Internal Server Error!"
        }, 500)
    }
}
export const deleteUser = async(c:Context)=>{
    try {
        const userId = c.req.param("id");
        const user = await prisma.user.findUnique({
            where:{id: Number(userId)}
        })
        if (!user){
            return c.json({
                success:false,
                message: "User not found!"
            }, 404)
        }
        await prisma.user.delete({
            where:{id: Number(userId)}
        })
        return c.json({
            success:true,
            message: "User deleted successfully!"
        }, 200) 
    } catch (error) {
        console.error(`Error when deleting user: ${error}`);
        return c.json({
            success:false,
            message: "Internal Server Error!"
        }, 500)
    }
}
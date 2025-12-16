import type { Context } from "hono";
import prisma from "../../prisma/client";
import type { Loginrequest } from "../types/auth";
import { sign } from "hono/jwt";
export const login = async(c:Context)=>{
    try {
        const { username, password} = c.get('validatedBody') as Loginrequest
        const user = await prisma.user.findFirst({
            where:{
                username,
            }
        })
        if(!user){
            return c.json({
                success:false,
                message: "Data user tidak ditemukan!"
            }, 401)
        }
        const isPasswordValid = user.password ? await Bun.password.verify(password, user.password):false;
        if(!isPasswordValid){
            return c.json({
                success:false,
                message: "Password salah!"
            }, 401)
        }
        const payload = {
            sub: user.id,   
            username: user.username,
            exp: Math.floor(Date.now() / 1000) + 60 * 60, // Token expires in 1 hour
        }
        const secret = process.env.JWT_SECRET || 'default';
        const token = await sign(payload, secret)
        const { password:_, ...userData} = user;
        return c.json({
            success:true,
            message: "Login berhasil!",
            data:{ 
                user: userData,
                token,
            }
        }, 200)
    } catch (error) {
        return c.json({
            success:false,
            message: "Internal Server Error!"
        }, 500)
    }
}
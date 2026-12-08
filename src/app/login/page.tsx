"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import React from "react";
import {useRouter} from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
export default function LoginPage() {

    const router = useRouter()

    const [user,setUser] = React.useState({
        email:"",
        password:""
    });

    const [buttonDisabled,setButtonDisabled] = React.useState(false)

    const [loading,setLoading] = React.useState(false)

    const onLogin = async () => {
        try {
            setLoading(true)
            const response = await axios.post("/api/users/login",user);
            toast.success("Login success")
            router.push("/profile")
        } catch (error : any) {
            console.log("Login failed",error.message)
            toast.error(error.message)
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
         if( user.email.length > 0 && user.password.length > 0){
            setButtonDisabled(false)
        } else {
            setButtonDisabled(true)
        }
    },[user])


    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-2xl font-bold">{buttonDisabled ? "Processing": "Login"}</h1>
            <hr />
            <hr/>
            <label htmlFor="email">Email</label>
            <input className="border border-gray-300 rounded-md p-2 mb-4" 
            type="email" id="email" value={user.email} placeholder="Email" onChange={(e) => setUser({...user,email:e.target.value})} />
            <label htmlFor="password">Password</label>
            <input className="border border-gray-300 rounded-md p-2 mb-4" 
            type="password" id="password" value={user.password} placeholder="Password" onChange={(e) => setUser({...user,password:e.target.value})} />
            <button onClick={onLogin} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors duration-300">{buttonDisabled ? "No login": "Login"}</button>
            <p className="mt-4">Don't have an account? <Link href="/signup" className="text-blue-500 hover:underline">Signup</Link></p>
        <div className="flex justify-end mb-4">
            <Link
                href="/forgotpassword"
                className="text-blue-500 hover:underline text-sm"
            >
                Forgot Password?
            </Link>
        </div>
        </div> 
        
    )
}
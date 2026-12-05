"use client";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import Link from "next/link";
import React from "react";
import {useRouter} from "next/navigation";
import axios from "axios";

export default function signupPage() {

    const router = useRouter();

    const [user,setUser] = React.useState({
        username:"",
        email:"",
        password:""
    });

    const [buttonDisabled,setButtonDisabled] = React.useState(false)

    const [loading,setLoading] = React.useState(false);

    const onSingnup = async () => {
        try {
            setLoading(true)
            axios.post("/api/users/signup",user)
            router.push("/login")
        } catch (error:any) {
            console.log("Signup failed", error.message);
            toast.error(error.message)
        }
    }

    useEffect(()=>{
        if(user.username.length > 0 && user.email.length > 0 && user.password.length > 0){
            setButtonDisabled(false)
        } else {
            setButtonDisabled(true)
        }
    },[user])


    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-2xl font-bold">{loading ?"Processing": "Signup"}</h1>
            <hr />
            <hr/>
            <label htmlFor="username">Username</label>
            <input className="border border-gray-300 rounded-md p-2 mb-4" 
            type="text" id="username" value={user.username} placeholder="Username" onChange={(e) => setUser({...user,username:e.target.value})} />
            <label htmlFor="email">Email</label>
            <input className="border border-gray-300 rounded-md p-2 mb-4" 
            type="email" id="email" value={user.email} placeholder="Email" onChange={(e) => setUser({...user,email:e.target.value})} />
            <label htmlFor="password">Password</label>
            <input className="border border-gray-300 rounded-md p-2 mb-4" 
            type="password" id="password" value={user.password} placeholder="Password" onChange={(e) => setUser({...user,password:e.target.value})} />
            <button onClick={onSingnup} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors duration-300">{buttonDisabled ? "No signup" : "Signup"}</button>
            <p className="mt-4">Already have an account? <Link href="/login" className="text-blue-500 hover:underline">Login</Link></p>

        </div>
    )
}
"use client"

import axios from "axios";
import Link from "next/link"
import {toast} from "react-hot-toast"
import { useRouter } from "next/navigation";



export default function ProfilePage() {

  const router = useRouter()

  const logout = async ()=>{
    try {
      await axios.get("/api/users/logout")
      toast.success("Logged out successfully")
      router.push("/login")
    } catch ( error : any) {
      console.log(error.message)

      toast.error(error.message)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-2xl font-bold">Profile Page</h1>
      <hr/>
      <p className="mt-4">Welcome to your profile!</p>
      <hr/>
      <button onClick={logout}
       className="bg-blue-500 mt-4 hover:bg-blue-700 text-white
       font-bold py-2 px-4 rounded"
       >Logout</button>
    </div>
  );
}
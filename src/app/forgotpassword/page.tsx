"use client";

import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");

    const forgotPassword = async () => {
        try {
            const response = await axios.post(
                "/api/users/forgotpassword",
                { email }
            );

            toast.success(response.data.message);
        } catch (error: any) {
            toast.error(
                error.response?.data?.error || "Something went wrong"
            );
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-2xl font-bold mb-4">
                Forgot Password
            </h1>

            <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border p-2 rounded-md mb-4"
            />

            <button
                onClick={forgotPassword}
                className="bg-blue-500 text-white p-2 rounded-md"
            >
                Send Reset Link
            </button>
        </div>
    );
}
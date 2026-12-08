
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function ResetPasswordPage() {

    const router = useRouter();

    const [token, setToken] = useState("");

    const [user, setUser] = useState({
        password: "",
        confirmPassword: ""
    });

    const [buttonDisabled, setButtonDisabled] = useState(false);

    useEffect(() => {
        const urlToken = new URLSearchParams(window.location.search).get("token");
        setToken(urlToken || "");
    }, []);

    const resetPassword = async () => {
        try {

            if (!token) {
                toast.error("Invalid or missing token");
                return;
            }

            if (!user.password || !user.confirmPassword) {
                toast.error("Please fill in all fields");
                return;
            }

            if (user.password !== user.confirmPassword) {
                toast.error("Passwords do not match");
                return;
            }

            setButtonDisabled(true);

            const response = await axios.post("/api/users/resetpassword", {
                token,
                password: user.password,
                confirmPassword: user.confirmPassword
            });

            toast.success(response.data.message);

            router.push("/login");

        } catch (error: any) {
            toast.error(
                error.response?.data?.error || "Something went wrong"
            );
        } finally {
            setButtonDisabled(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">

            <h1 className="text-2xl font-bold">
                Reset Password
            </h1>

            <label htmlFor="password">New Password</label>

            <input
                className="border border-gray-300 rounded-md p-2 mb-4"
                type="password"
                id="password"
                value={user.password}
                placeholder="New Password"
                onChange={(e) =>
                    setUser({ ...user, password: e.target.value })
                }
            />

            <label htmlFor="confirmPassword">Confirm Password</label>

            <input
                className="border border-gray-300 rounded-md p-2 mb-4"
                type="password"
                id="confirmPassword"
                value={user.confirmPassword}
                placeholder="Confirm Password"
                onChange={(e) =>
                    setUser({ ...user, confirmPassword: e.target.value })
                }
            />

            <button
                onClick={resetPassword}
                disabled={buttonDisabled}
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50"
            >
                {buttonDisabled ? "Processing..." : "Reset Password"}
            </button>

            <p className="mt-4">
                Remember your password?{" "}
                <Link href="/login" className="text-blue-500 hover:underline">
                    Login
                </Link>
            </p>

        </div>
    );
}

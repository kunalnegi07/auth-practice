
import { connect } from "@/src/dbConfig/dbConfig";
import User from "@/src/models/userModel.js";
import bcrypt from "bcryptjs";
import { createHash } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        await connect();

        const { token, password, confirmPassword } = await request.json();

        if (!token || !password || !confirmPassword) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }

        if (password !== confirmPassword) {
            return NextResponse.json(
                { error: "Passwords do not match" },
                { status: 400 }
            );
        }

        const hashedToken = createHash("sha256")
                            .update(token)
                            .digest("hex");

        const user = await User.findOne({
            forgotPasswordToken: hashedToken,
            forgotPasswordTokenExpires: { $gt: new Date() }
        });

        if (!user) {
            return NextResponse.json(
                { error: "Invalid or expired token" },
                { status: 400 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        user.password = hashedPassword;

        user.forgotPasswordToken = undefined;
        user.forgotPasswordTokenExpires = undefined;

        await user.save();

        return NextResponse.json({
            message: "Password changed successfully",
            success: true
        });

    } catch (error: any) {
        console.error("Reset password error:", error);

        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        );
    }
}

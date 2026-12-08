
import { connect } from "@/src/dbConfig/dbConfig";
import User from "@/src/models/userModel.js";
import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
export async function POST(request: NextRequest) {
    try {
        await connect();

        const { token } = await request.json();

        if (!token) {
            return NextResponse.json(
                { error: "Token is required" },
                { status: 400 }
            );
        }

        const hashedToken = createHash("sha256")
        .update(token)
        .digest("hex");

            const user = await User.findOne({
                verifyToken: hashedToken,
                verifyTokenExpires: { $gt: new Date() }
            });

        if (!user) {
            return NextResponse.json(
                { error: "Invalid or expired token" },
                { status: 400 }
            );
        }

        user.isVerified = true;
        user.verifyToken = undefined;
        user.verifyTokenExpires = undefined;

        await user.save();

        return NextResponse.json({
            message: "User verified successfully",
            success: true
        });

    } catch (error: any) {
        console.error("Verification error:", error);

        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        );
    }
}

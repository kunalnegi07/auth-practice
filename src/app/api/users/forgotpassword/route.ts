
import { connect } from "@/src/dbConfig/dbConfig";
import User from "@/src/models/userModel.js";
import { sendEmail } from "@/src/helpers/mailer";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        await connect();

        const { email } = await request.json();

        if (!email) {
            return NextResponse.json(
                { error: "Email is required" },
                { status: 400 }
            );
        }

        const user = await User.findOne({ email });

        if (user) {
            await sendEmail({
                email,
                emailType: "RESET",
                userId: user._id
            });
        }

        return NextResponse.json({
            message: "If an account exists, a reset link has been sent.",
            success: true
        });

    } catch (error: any) {
        console.error("Forgot password error:", error);

        return NextResponse.json(
            { error: "Something went wrong" },
            { status: 500 }
        );
    }
}

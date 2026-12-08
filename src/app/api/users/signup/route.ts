
import {connect} from "@/src/dbConfig/dbConfig.ts"
import User from "@/src/models/userModel.js";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { sendEmail } from "@/src/helpers/mailer";

await  connect();

export async function POST(request: NextRequest) {
    try {

        const reqBody = await request.json();
        const { username, email, password } = reqBody;

        const user = await User.findOne({
            $or: [{ username }, { email }]
        });

        if (user) {
            return NextResponse.json(
                { error: "User already exists" },
                { status: 400 }
            );
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const createdUser = new User({
            username,
            email,
            password: hashedPassword
        });

        const savedUser = await createdUser.save();

        await sendEmail({
            email,
            emailType: "VERIFY",
            userId: savedUser._id
        });

        return NextResponse.json({
            message: "User created successfully",
            success: true,
            savedUser
        }, { status: 201 });

    } catch (error: any) {

    return NextResponse.json(
        { error: error.message },
        { status: 500 }
    );
}
}

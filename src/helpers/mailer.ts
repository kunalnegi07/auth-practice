
import { MailtrapClient } from "mailtrap";
import User from "../models/userModel";
import { randomBytes, createHash } from "crypto";

const client = new MailtrapClient({
    token: process.env.MAILTRAP_API_KEY!,
    sandbox: true,
    sandboxId: Number(process.env.MAILTRAP_SANDBOX_ID)
});

export const sendEmail = async ({
    email,
    emailType,
    userId
}: any) => {
    try {
        // Generate a random token
        const resetToken = randomBytes(32).toString("hex");

        // Hash token before storing in database
        const hashedToken = createHash("sha256")
            .update(resetToken)
            .digest("hex");

        const isVerify = emailType === "VERIFY";

        if (isVerify) {
            await User.findByIdAndUpdate(userId, {
                verifyToken: hashedToken,
                verifyTokenExpires: new Date(Date.now() + 3600000)
            });
        } else {
            await User.findByIdAndUpdate(userId, {
                forgotPasswordToken: hashedToken,
                forgotPasswordTokenExpires: new Date(Date.now() + 90000000000000000000000000)
            });
        }

        const page = isVerify ? "verifyemail" : "resetpassword";

        const url = `${process.env.DOMAIN}/${page}?token=${resetToken}`;

        return await client.send({
            from: {
                name: "Your App",
                email: "hello@example.com"
            },
            to: [{ email }],
            subject: isVerify
                ? "Verify your email"
                : "Reset your password",
            html: `
                <h2>${isVerify ? "Verify Email" : "Reset Password"}</h2>
                <p>Click the link below:</p>
                <a href="${url}">Continue</a>
                <p>This link expires in ${
                    isVerify ? "1 hour" : "15 minutes"
                }.</p>
            `
        });

    } catch (error: any) {
        console.error("Mailtrap error:", error);
        throw error;
    }
};

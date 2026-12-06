import {connect} from "@/src/dbConfig/dbConfig"
import User from "@/src/models/userModel.js";
import { NextRequest, NextResponse } from "next/server";

await connect()

export async function GET(){
    try {
        const response = NextResponse.json({
            message : "Logout successfull",
            success : true,
        })

        response.cookies.set("token","",{httpOny: true,expires: new Date(0)})
        return response
    } catch (error: any) {
        return NextResponse.json({error: error.message},{status: 500})
    }
}
import { getDataFromToken } from "@/src/helpers/getDataFromToken";      

import { NextResponse,NextRequest } from "next/server";
import User from "@/src/models/userModel"
import { connect } from "@/src/dbConfig/dbConfig";

await connect()

export async function GET(request: NextRequest){
    try {
       const userId =  await getDataFromToken(request);
       const user = await User.findById({_id : userId}).select("-password -token -isAdmin")
       return NextResponse.json({message : "User found",data : user})

    } catch (error : any) {
        return NextResponse.json({error : error.message},{status : 400})
    }
}
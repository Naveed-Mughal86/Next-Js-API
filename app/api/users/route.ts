import { connectDB } from "@/lib/db."
import { NextResponse } from "next/server"
import User from "@/models/User";


export async function GET(){
    try{
    await connectDB();
    const users = await User.find();

    return NextResponse.json(users, {status: 200})

    }catch(error){
        return NextResponse.json({
            message: "Server Error"
        },{
            status: 500
        })
    }
}

                // Add new user into the list
export async function POST(request: Request){
    try{
        await connectDB();

        const body = await request.json();
        const {name, email, age} = body;

        // Validation
        if(!name || !email){
            return NextResponse.json({
                message: "Name and Email is required",
            },
        {status: 400})
        }

        const newUser = await User.create({
            name,
            email,
            age
        })

        return NextResponse.json({
            newUser
        },
    {status: 201})
    }
    catch(error){
        return NextResponse.json({
            message: "Internal server error",
        },
    {status: 500})
    }
}


import { connectDB } from "@/lib/db.";
import User from "@/models/User";
import { NextResponse } from "next/server";

// interface Params{
//     params: {
//         id: string
//     };
// }

// Get user by id

export async function GET(
    request: Request, 
    context : {params: Promise<{id: string}>}
){
    const {id} = await context.params
    try{
        await connectDB();
        const user = await User.findById(id);

        if(!user){
            return NextResponse.json({
                message: "User not found"
            },{
                status: 404
            })
        }

        return NextResponse.json(user, {status: 200});
    }catch(error){
        return NextResponse.json({
            message: "Server Error"
        }, {
            status: 500
        })
    }   
}

// Delete User

export async function DELETE(
    request: Request,
    context : {params: Promise<{id: string}>}
){
    const {id} = await context.params
    try{
        await connectDB();

        const deleteUser = await User.findByIdAndDelete(id);

        if(!deleteUser){
            return NextResponse.json({
                message: "User not found"
            }, {
                status: 404
            })
        }

        return NextResponse.json({
            message: "User deleted successfully"
        }, {
            status: 200
        });
    }catch(error) {
        return NextResponse.json({
            message: "Server Error"
        },{status: 500})
    }
}
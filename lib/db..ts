import mongoose from "mongoose";

export async function connectDB(){
    if(mongoose.connection.readyState >= 1){
        return;
    }

    try{
        await mongoose.connect(process.env.MONGODB_URI!);
        console.log("Mongo DB Connected")
    }catch(error){
        console.log("DB connection error" , error)
    }
}
import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://greatstack:hc699090@cluster0.uri3yvv.mongodb.net/food-del').then(()=>console.log("DB connected"))
}


import mongoose from "mongoose";

// function to connect to the mongodb
export const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () =>
            console.log("database Connected")
        );
        // await mongoose.connect(`${process.env.MONGODB_URI}/chat-app`);
        await mongoose.connect(process.env.MONGODB_URI);
    }
    catch(error) {
        console.log(error);
    }
}
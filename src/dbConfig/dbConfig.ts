import mongoose from 'mongoose';

export async function connect(){
    try{
        await mongoose.connect(process.env.MONGO_URI!);
        const connection = mongoose.connection;
        
        connection.on('open', () => {
            console.log("MongoDB database connection established successfully");
        });

        connection.on('error', (err) => {
            console.error("MongoDB connection error:", err);
            process.exit(); // Exit the process with an error code
        });

    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}
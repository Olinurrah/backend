const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const MONGO_URI = process.env.MONGO_URI;
        
        console.log("Mongo URI exists:", Boolean(MONGO_URI));

        if (!MONGO_URI) {
            throw new Error("MONGO_URI is missing from .env");
        }

        await mongoose.connect(MONGO_URI,{
            serverSelectionTimeoutMS:5000
        });
        console.log("Mongodb Connected Successfully!");

    }
    catch (error) {
        console.error("MongoDB Connection Failed", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
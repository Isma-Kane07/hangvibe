import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connectee : ${conn.connection.host}`)
    } catch (error) {
        console.log("Erreur lors de la connexion", error);
        process.exit(1);
    }
}
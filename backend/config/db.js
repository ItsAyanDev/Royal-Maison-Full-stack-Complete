import mongoose from 'mongoose'

export const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.DB_URL)
        console.log(`MongoDB Conencted: ${connect.connection.host} `);
    } catch (error) {
        console.log(`Error : ${error.message} `);
        process.exit(1)
    }
}
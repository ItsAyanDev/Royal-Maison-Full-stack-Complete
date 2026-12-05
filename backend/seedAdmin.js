import 'dotenv/config'
import Admin from './models/Admin.js';
import bcrypt from 'bcryptjs';
import { connectDB } from './config/db.js';

const seedAdmin = async () => {
    try {

        await connectDB();

        const name = process.env.ADMIN_NAME
        const email = process.env.ADMIN_EMAIL
        const password = process.env.ADMIN_PASSWORD

        if (!name || !email || !password) {
            console.log("write name email password in .env file");
            process.exit(1)
        }

        const existingEmail = await Admin.findOne({ email: email.toLowerCase() })
        if (existingEmail) {
            console.log("Admin already exist : ", existingEmail.email);
            process.exit(0)
        }

        const hashPassword = await bcrypt.hash(password, 10)

        const createAdmin = await Admin.create({
            name , email , password:hashPassword, role:"admin"
        })

        console.log("Admin successfully created : ", createAdmin.email )
        process.exit(0)
    } catch (error) {
        console.log('seed error : ', error.message);
        process.exit(1)
    }
}

seedAdmin()
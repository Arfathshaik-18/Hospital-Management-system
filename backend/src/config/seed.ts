import { Doctor, UserRole } from "../entities/doctor.js";
import AppDataSource from "./data-sorce.js";
import bcrypt from "bcrypt";

const createAdmin = async () => {

    try {
        await AppDataSource.initialize()

    const doctorRepository = AppDataSource.getRepository(Doctor);

    const existingSuperAdmin = await doctorRepository.findOne({
        where : {
            role : UserRole.ADMIN
        }
    })

    if (existingSuperAdmin) {
        throw new Error("Admin already exists")
    }

    const hashedPassword = await bcrypt.hash("Arfath@16",10);

    const Admin =  doctorRepository.create({
        name : "Admin",
        email : "admin@gmail.com",
        password : hashedPassword,
        mobile : "7799790010",
        role : UserRole.ADMIN
    })

    await doctorRepository.save(Admin);

    console.log("Admin is created successfully")

    } catch (err : any) {
        console.log("Error while creating Admin: ",err)
    } finally {
        if (AppDataSource.isInitialized) {
            await AppDataSource.destroy();
        }
    }
 
} 

createAdmin();
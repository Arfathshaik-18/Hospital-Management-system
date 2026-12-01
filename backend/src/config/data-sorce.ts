import "reflect-metadata"
import { DataSource } from "typeorm"

import { Doctor } from "../entities/doctor.js"
import { Patient } from "../entities/patient.js"
import { Appointment } from "../entities/appointments.js"

const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "root123",
    database: "hospital_management",
    logging: true,
    synchronize: true,
    entities: [Doctor, Patient, Appointment ]
})

export default AppDataSource
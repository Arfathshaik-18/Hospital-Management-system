import "reflect-metadata";
import AppDataSource from "./config/data-sorce.js";

import cors from "cors";
import express from "express";

import authRoutes from './routes/auth.routes.js';
import doctorRoutes from './routes/doctor.routes.js';
import patientRoutes from './routes/patient.routes.js';
import appointmentRoutes from './routes/appointment.routes.js'

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', authRoutes);
app.use('/api',doctorRoutes);
app.use('/api',patientRoutes);
app.use('/api', appointmentRoutes);

AppDataSource.initialize()
    .then(() => {

        console.log("Database Connected")

        app.get('/', (req: any, res: any) => {
            res.send("Hello World!");
        })

        app.listen(5000, () => {
            console.log("Backend running on 5000");
        });
    })
    

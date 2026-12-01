import "reflect-metadata";
import { Entity, PrimaryGeneratedColumn, Column, Index, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { Doctor } from "./doctor.js";
import { Patient } from "./patient.js";

export enum AppointmentStatus {
    ACTIVE = "Active",
    COMPLETED = "Completed",
    SCHEDULED = "Scheduled",
    CANCELLED = "Cancelled"
}

@Entity()

@Index(
    "IDX_Appointment_Record_Active_Unique",
    ["doctorId", "patientId"],
    {
        unique: true,
        where: "'deletedAt' IS NULL"
    }
)

export class Appointment {

    @PrimaryGeneratedColumn()
    id!: number

    @Column({ type: "integer" })
    doctorId!: number

    @ManyToOne(
        () => Doctor,
        (doctor) => doctor.appointments,
        {
            nullable: true,
            onDelete: "CASCADE"
        }
    )
    @JoinColumn({ name: "doctorId" })
    doctor!: Doctor

    @Column({ type: "integer" })
    patientId!: number

    @ManyToOne(
        () => Patient,
        (patient) => patient.appointments,
        {
            nullable: true,
            onDelete: "CASCADE"
        }
    )
    @JoinColumn({ name: "patientId" })
    patient!: Patient

    @Column({ type: "date", nullable: true })
    appointmentDate!: Date

    @Column({ type: "enum", enum: AppointmentStatus, default: AppointmentStatus.ACTIVE})
    appointmentStatus!: AppointmentStatus

    @Column({ type: "time", nullable: true})
    meetingTime!: string

    @Column({ type: "time", nullable: true})
    endingTime!: string

    @CreateDateColumn()
    createdAt!: Date

    @UpdateDateColumn()
    updatedAt!: Date

    @DeleteDateColumn({ type: "timestamp", nullable: true, name: "deletedAt" })
    deletedAt!: Date
    
}
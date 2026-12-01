import "reflect-metadata";
import { Entity, Column, PrimaryGeneratedColumn, Index, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToMany } from "typeorm";
import { Appointment } from "./appointments.js";

export enum PatientGender {
    MALE = "Male",
    FEMALE = "Female"
}

@Entity()

@Index(
    "IDX_Patient_email_active_unique",
    ["email"],
    {
        unique: true,
        where: '"deletedAt" IS NULL'
    }
)

@Index(
    "IDX_Patient_mobile_active_unique",
    ["phoneNumber"],
    {
        unique: true,
        where: '"deletedAt" IS NULL'
    }
)

export class Patient {

    @PrimaryGeneratedColumn()
    id!: number

    @Column({ type: "varchar" })
    name!: string;

    @Column({ type: "varchar" })
    email!: string

    @Column({ type: "varchar", nullable: true})
    password!: string

    @Column({ type: "varchar" })
    phoneNumber!: string

    @Column({ type : "integer"})
    age! : number

    @Column({type : "enum", enum : PatientGender, default : PatientGender.MALE})
    gender! : PatientGender

    @Column({ type: "varchar" })
    area!: string

    @Column({ type: "varchar" })
    state!: string

    @Column({ type: "varchar" })
    district!: string

    @CreateDateColumn()
    createdAt!: Date

    @UpdateDateColumn()
    updatedAt!: Date

    @DeleteDateColumn({ type: "timestamp", nullable: true, name: "deletedAt" })
    deletedAt!: Date

    @OneToMany(() => Appointment, (appointments) => appointments.patient)
    appointments!: Appointment[]
}
import "reflect-metadata";
import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn, CreateDateColumn, DeleteDateColumn, Index, OneToMany } from "typeorm";
import { Appointment } from "./appointments.js";

export enum UserRole {
    ADMIN = "Admin",
    DOCTOR = "Doctor"
}

export enum DoctorStatus {
    ACTIVE = "Active",
    ON_LEAVE = "On Leave",
    INACTIVE = "Inactive"
}

@Entity()

@Index(
    "IDX_Doctor_email_active_unique",
    ["email"],
    {
        unique : true,
        where : '"deletedAt" IS NULL'
    }
)

@Index(
    "IDX_Doctor_mobile_active_unique",
    ["mobile"],
    {
        unique : true,
        where : '"deletedAt" IS NULL'
    }
)

export class Doctor {

    @PrimaryGeneratedColumn()
    id! : number

    @Column({type : "varchar"})
    name! : string

    @Column({type : "varchar"})
    email! : string

    @Column({type : "varchar"})
    password! : string

    @Column({type : "text", nullable : true})
    specialization! : string

    @Column({type : "integer", nullable : true})
    experiance! : number

    @Column({type : "text"})
    mobile! : string

    @Column({type : "enum", enum:DoctorStatus, default: DoctorStatus.ACTIVE})
    status! : DoctorStatus

    @Column({ type : "enum", enum : UserRole, default : UserRole.DOCTOR})
    role! : UserRole

    @Column({ type: "text", nullable: true})
    startDay! : string

    @Column({ type: "text", nullable: true})
    endDay! : string

    @Column({ type: "time", nullable: true})
    startTime! : string

    @Column({ type: "time", nullable: true})
    endTime! : string

    @CreateDateColumn()
    createdAt! : Date

    @UpdateDateColumn()
    updatedAt! : Date

    @DeleteDateColumn({type : "timestamp", nullable : true, name : "deletedAt"})
    deletedAt! : Date

    @OneToMany(() => Appointment, (appointments) => appointments.doctor)
    appointments! : Appointment[]

}
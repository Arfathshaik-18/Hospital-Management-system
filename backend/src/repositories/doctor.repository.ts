import AppDataSource from "../config/data-sorce.js";
import bcrypt from "bcrypt"
import { Doctor, DoctorStatus } from "../entities/doctor.js";
import { ILike } from "typeorm";
import { appointementRepository } from "./appointement.repository.js";

const doctorRepository = AppDataSource.getRepository(Doctor);

export const findDoctorByMobile = async (mobile: string) => {
    return doctorRepository.findOne({
        where: { mobile }
    })
}

export const findDoctorById = async (id: number) => {
    return doctorRepository.findOne({
        where: { id }
    })
}

export const findDoctorByDoctorId = async (doctorId: number) => {
    return doctorRepository.findOne({
        where: {
            id: doctorId
        }
    })
}

export const findDoctorByEmail = async (email : string) => {
    return doctorRepository.findOne({
        where : { email }
    })
}


export const addDoctor = async (doctorData: Partial<Doctor>) => {

    const hashedPassword = await bcrypt.hash(doctorData.password!, 10);

    const doctor = doctorRepository.create({ ...doctorData, password: hashedPassword });

    return await doctorRepository.save(doctor);
}

export const getDoctors = async () => {
    return await doctorRepository.find();
}

export const getDoctor = async (id: number) => {
    return await doctorRepository.findOneBy({ id })
}

export const deleteDoctor = async (id: number) => {
    const user = await findDoctorById(id);

    if (!user) {
        throw new Error("User not found")
    }

    if (user.role === "Admin") {
        throw new Error("Admin cant be deleted")
    }

    return await doctorRepository.softDelete({ id })
}

export const updateDoctor = async (id: number, doctorData: Partial<Doctor>) => {
    return await doctorRepository.update(
        { id: id },
        doctorData
    )
}

export const updateDoctorProfile = async (id: number, doctorData: Partial<Doctor>) => {
    return await doctorRepository.update(
        {id: id},
        doctorData
    )
}

export const updateScheduleTime = async (id: number, doctorData: Partial<Doctor>) => {
    return await doctorRepository.update(
        {id: id},
        doctorData
    )
}

export const searchDoctor = async (name?: string, specialization?: string) => {

    const conditions: any[] = [];

    if (name) {
        conditions.push({
            name: ILike(`%${name}%`)
        })
    }

    if (specialization) {
        conditions.push({
            specialization: ILike(`%${specialization}%`)
        })
    }

    return await doctorRepository.find({
        where: conditions
    })
}

export const updateDoctorStatus = async (id: number, status: DoctorStatus) => {

    const doctor = await findDoctorById(id);

    if (!doctor) {
        throw new Error("Doctor not found")
    }

    if (!Object.values(DoctorStatus).includes(status)) {
        throw new Error("Status value doesnt exist")
    }

    doctor.status = status

    return await doctorRepository.save(doctor);
}

export const getMyAppointments = async (doctorId: number) => {
    return await appointementRepository.find({
        where: {
            doctorId
        },
        relations: {
            doctor: true,
            patient: true
        },
        order: {
            createdAt: "DESC"
        }
    })
}

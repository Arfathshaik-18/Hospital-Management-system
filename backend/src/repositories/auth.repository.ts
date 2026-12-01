import AppDataSource from "../config/data-sorce.js";
import { Doctor } from "../entities/doctor.js";
import { patientRepository } from "./patient.repository.js";

export const doctorRepository = AppDataSource.getRepository(Doctor);

export const findUserByEmailInDoctor = async (email: string) => {
    return await doctorRepository.findOne({
        where: {
            email
        }
    })
}

export const findUserByEmailInPatient = async (email: string) => {
    return await patientRepository.findOne({
        where: {
            email
        }
    })
}

export const findStaffByIdInDoctor = async (id : number) => {
    return await doctorRepository.findOne({
        where : {
            id
        }
    })
}

export const findPatientByIdInPatient = async (id: number) => {
    return await patientRepository.findOne({
        where : {id}
    })
}
import { ILike } from "typeorm";
import AppDataSource from "../config/data-sorce.js";
import { Patient } from "../entities/patient.js";
import bcryt from "bcrypt";

export const patientRepository = AppDataSource.getRepository(Patient);

export const findPatientByEmail = async (email: string) => {
    return await patientRepository.findOne({
        where: { email }
    })
}

export const findPatientByPhoneNumber = async (phoneNumber: string) => {
    return await patientRepository.findOne({
        where: { phoneNumber }
    })
}

export const findPatientById = async (id: number) => {
    return await patientRepository.findOne({
        where: {id}
    })
}

export const getPatients = async () => {
    return await patientRepository.find();
}

export const getPatient = async (id: number) => {
    return await patientRepository.findOne({
        where: {
            id
        },
        relations: {
            
        }
    })
}

export const searchPatient = async (patientName?: string, phoneNumber?: string) => {

    const conditions: any[] = [];

    if (patientName) {
        conditions.push({
            name: ILike(`%${patientName}%`)

        })
    }

    if (phoneNumber) {
        conditions.push({
            phoneNumber: ILike(`%${phoneNumber}%`)
        })
    }

    return await patientRepository.find({
        where: conditions
    })
}

export const createPatient = async (patientData: Partial<Patient>) => {

    const hashedPassword = await bcryt.hash(patientData.password, 10);

    const patient = patientRepository.create({ ...patientData, password: hashedPassword })

    return await patientRepository.save(patient);
}

export const updateProfile = async (id: number, patientData: Partial<Patient>) => {
    return await patientRepository.update(
        {id: id},
        patientData
    )
}
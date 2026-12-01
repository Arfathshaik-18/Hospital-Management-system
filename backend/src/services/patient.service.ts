import { Patient } from "../entities/patient.js";
import { getPatients, getPatient, searchPatient, createPatient, findPatientByPhoneNumber, updateProfile, findPatientById } from "../repositories/patient.repository.js";

export const viewPatients = async () => {
    return await getPatients();
}

export const viewPatient = async (id : number) => {
    return await getPatient(id);
}

export const filterPatient = async (patientName?: string, phoneNumber?: string) => {
    return await searchPatient(patientName, phoneNumber);
}

export const addPatient = async (patientData: Partial<Patient>) => {

    const existingPatient = await findPatientByPhoneNumber(patientData.phoneNumber!) 

    if (existingPatient) {
        throw new Error("Patient alredy exists")
    }

    return await createPatient(patientData);
    
}

export const editProfile = async (id: number, patientData: Partial<Patient>) => {

    const patient = await findPatientById(id);

    if (!patient) {
        throw new Error("Patient not found")
    }

    return await updateProfile(id, patientData);
}
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { doctorRepository } from "../repositories/auth.repository.js";

import { findUserByEmailInDoctor, findUserByEmailInPatient, findStaffByIdInDoctor, findPatientByIdInPatient } from "../repositories/auth.repository.js";
import { patientRepository } from "../repositories/patient.repository.js";

export const login = async (email: string, password: string) => {

    const staff = await findUserByEmailInDoctor(email);

    if (staff) {

        const isPasswordMatch = await bcrypt.compare(password, staff.password);

        if (!isPasswordMatch) {
            throw new Error("Password is Incorrect")
        }

        const token = await jwt.sign(
            {id: staff.id, role: staff.role},
            "my_secreat_key_2026",
        )

        return {
            token,
            user : {
                id: staff.id,
                name: staff.name,
                email: staff.email,
                mobile: staff.mobile,
                experiance: staff.experiance,
                specialization: staff.specialization,
                role: staff.role,
                type: "STAFF"
            }
        }
    }

    const patient = await findUserByEmailInPatient(email);

    if (patient) {

        const isPasswordMatch = await bcrypt.compare(password, patient.password)

        if (!isPasswordMatch) {
            throw new Error("Incorrect Password")
        }

        const token = await jwt.sign(
            {id: patient.id, type: "PATIENT", role: "Patient"},
            "my_secreat_key_2026",{
                expiresIn : "1d"
            }
        )

        return {
            token,
            user : {
                id: patient.id,
                name: patient.name,
                email: patient.email,
                age: patient.age,
                gender: patient.gender,
                phoneNumber: patient.phoneNumber,
                area: patient.area,
                district: patient.district,
                role: "Patient",
                type: "PATIENT"
            }
        }
    }
    
    throw new Error("User doesmt exist")
}

export const changePassword = async (id: number, oldPassword: string, newPassword: string) => {

    const staff = await findStaffByIdInDoctor(id);

    if (staff) {

        if (oldPassword === newPassword) {
            throw new Error("Old password and New password should be different")
        }

        const passwordMatch = await bcrypt.compare(oldPassword, staff.password);

        if (!passwordMatch) {
            throw new Error("You have entered incorrect previous password")
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10)

        staff.password = hashedPassword

        await doctorRepository.save(staff);

        return  {
            message: "Password changed succesfully"
        }
    }

    const patient = await findPatientByIdInPatient(id);

    if (patient) {

        if (oldPassword === newPassword) {
            throw new Error("Old password and New password must be different")
        }

        const passwordMatch = await bcrypt.compare(oldPassword, patient.password);

        if (!passwordMatch) {
            throw new Error("You have entered incorrect password")
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        patient.password = hashedPassword

        await patientRepository.save(patient);

        return {
            message: "Password changed successfully"
        }
    }


}
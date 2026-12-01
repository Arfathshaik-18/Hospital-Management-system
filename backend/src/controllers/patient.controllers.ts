import { Request, Response } from "express";
import { viewPatients, viewPatient, filterPatient, addPatient, editProfile } from "../services/patient.service.js";

export const getPatients = async (
    req: Request,
    res: Response
) => {
    try {
        const result = await viewPatients()
        res.status(200).json({
            message: "All Patients",
            data: result
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const getPatient = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);
        const result = await viewPatient(id)
        res.status(200).json({
            message: "Patient Details",
            data: result
        })
    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }

}

export const searchPatient = async (
    req: Request,
    res: Response
) => {
    try {

        const patientName = req.query.patientName as string || undefined;
        const phoneNumber = req.query.phoneNumber as string || undefined;

        const result = await filterPatient(patientName, phoneNumber);

        res.status(200).json({
            message: "Searched Results",
            data: result
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const createPatient = async (
    req: Request,
    res: Response
) => {

    try {

        const patient = await addPatient(req.body);

        res.status(200).json({
            message: "Patient added successfully",
            data: patient
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const updateProfile = async (
    req: Request,
    res: Response
) => {

    try {

        const id = Number(req.user?.id);

        if (Number.isNaN(id)) {
            return res.status(400).json({
                message: "PatientId must be number"
            })
        }

        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }

        const updatePayload = req.body.patientData ? req.body.patientData : req.body;

        const result = await editProfile(id, updatePayload);

        res.status(200).json({
            message: "Profile updated successfully",
            data: result
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}
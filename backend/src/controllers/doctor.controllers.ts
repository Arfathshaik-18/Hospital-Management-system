import { Request, Response } from "express";
import { 
    createDoctor,
    viewDoctors,
    viewDoctor,
    removeDoctor,
    editDoctor,
    editDoctorProfile,
    filterDoctor,
    changeDoctorStatus,
    viewMyAppointments,
    editScheduleTime
} from "../services/doctor.service.js";

export const addDoctor = async (
    req: Request,
    res: Response
) => {
    try {

        const doctor = await createDoctor(req.body);

        res.status(200).json({
            message : "Doctor added successfully",
            data: doctor
        })

    } catch (err : any) {

        if (err.message === "Doctor already exists") {
            return res.status(400).json({
                message: err.message
            })
        }

        res.status(500).json({
            message : err.message
        })
    }
}

export const getDoctors = async (
    req: Request,
    res: Response
) => {
    try {

        const response = await viewDoctors();

        res.status(200).json({
            message : "All Doctors",
            data: response
        })

    } catch (err : any) {
        res.status(500).json({
            message : err.message
        })
    }
}

export const getDoctor = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        const response = await viewDoctor(id);

        res.status(200).json({
            message: "Doctor Details",
            data: response
        })

    } catch (err : any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const deleteDoctor = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        const response = await removeDoctor(id);

        res.status(200).json({
            message: 'Doctor removed successfully',
            data: response
        })

    } catch (err : any) {
        res.status(500).json({
            message : err.message
        })
    }
}

export const updateDoctor = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);
        const result = await editDoctor(id, req.body);

        res.status(200).json({
            message : "Doctor update successfully",
            data: result
        })

    } catch (err : any) {
        res.status(500).json({
            message : err.message
        })
    }
}

export const updateScheduleTime = async (
    req: Request,
    res: Response
) => {

    try {

        const id = Number(req.user?.id);
        const doctorData = req.body

        if (!doctorData || Number(isNaN(id))) {
            res.status(400).json({
                message: "Missing of required fields or Invalid DoctorId type"
            })
        }

        const result = await editScheduleTime(id, doctorData);

        return res.status(200).json({
            message: "Schedule time updated successfully",
            data: result
        })
        

    } catch (err : any) {
        return res.status(500).json({
            message: err.message
        })
    }
}

export const updateDoctorProfile = async (
    req: Request,
    res: Response
) => {

    try {

        const id = Number(req.user?.id);

        const updatedPayload = req.body.doctorData ? req.body.doctorData : req.body

        const result = await editDoctorProfile(id, updatedPayload);

        res.status(200).json({
            message: "Profile updated successfully",
            data: result
        })

    } catch (err : any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const searchDoctor = async (
    req: Request,
    res: Response
) => {
    try {

        const name = req.query.name as string || undefined;
        const specialization = req.query.specialization as string || undefined;

        const result = await filterDoctor(name, specialization);

        res.status(200).json({
            message: "Searched Results",
            data: result
        })

    } catch (err : any) {
        res.status(500).json({
            message : err.message
        })
    }
}

export const updateDoctorStatus = async (
    req: Request,
    res: Response
) => {
    try {

        const id = Number(req.params.id);
        const {status} = req.body;

        const result = await changeDoctorStatus(id, status);

        res.status(200).json({
            message: "Status changed successfully",
            data: result
        })

    } catch (err : any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const getMyAppointments = async (
    req: Request,
    res: Response
) => {
    try {

        const doctorId = Number(req.user?.id);

        if (Number.isNaN(doctorId)) {
            res.status(400).json({
                message: "doctorId must be a valid number"
            })
        }

        const result = await viewMyAppointments(doctorId);

        res.status(200).json({
            message: "My Appointments",
            data: result
        })

    } catch (err : any) {
        res.status(500).json({
            message: err.message
        })
    }
}


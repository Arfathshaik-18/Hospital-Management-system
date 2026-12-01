import { Request, Response } from "express";
import { addAppointment, viewAppointments, viewAppointment, removeAppointment, changeStatus, viewMyAppointments, viewBookedSlots } from "../services/appointment.service.js";

export const createAppointment = async (
    req: Request,
    res: Response
) => {
    try {

        const doctorId = Number(req.params.doctorId);
        const patientId = req.user?.id;

        const appointmentDate = req.body.appointmentDate;
        const meetingTime = req.body.meetingTime;
        const endingTime = req.body.endingTime;

        if (
            Number.isNaN(doctorId) ||
            Number.isNaN(patientId)
        ) {
            return res.status(400).json({
                message: "doctorId and patientId must be valid numbers"
            })
        }

        if (!appointmentDate || !meetingTime || !endingTime) {
            return res.status(401).json({
                message: "Required fields are missing"
            })
        }

        const result = await addAppointment
            ({
                doctorId, patientId, appointmentDate, meetingTime, endingTime
            });

        res.status(200).json({
            message: "Appointment created succesfully",
            data: result
        })


    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const getAppointments = async (
    req: Request,
    res: Response
) => {
    try {

        const result = await viewAppointments();

        res.status(200).json({
            message: "All appointments details",
            data: result
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const getBookedSlots = async (
    req: Request,
    res: Response
) => {
    try {

        const doctorId = Number(req.params.doctorId);
        const appointmentDate = req.query.appointmentDate as string;

        if (!appointmentDate) {
            return res.status(400).json({ 
                success: false, 
                message: "Missing required query parameter: date" 
            });
        }

        const slots = await viewBookedSlots(doctorId, appointmentDate)

        res.status(200).json({
            message: "Doctors booked slots",
            data: slots
        })

    } catch (err : any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const getAppointment = async (
    req: Request,
    res: Response
) => {
    try {

        const id = Number(req.params.id);
        const response = await viewAppointment(id);

        res.status(200).json({
            message: "Appointment Details",
            data: response
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const deleteAppointment = async (
    req: Request,
    res: Response
) => {
    try {

        const id = Number(req.params.id);
        const result = await removeAppointment(id);

        res.status(200).json({
            message: "Appointment deleted successfully",
            data: result
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const updateAppointment = async (
    req: Request,
    res: Response
) => {
    try {

        const id = Number(req.params.id);
        const { status } = req.body;

        const result = await changeStatus(id, status);

        res.status(200).json({
            message: "Status changed successfully",
            data: result
        })

    } catch (err: any) {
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

        const patientId = Number(req.user?.id)

        if (Number.isNaN(patientId)) {
            return res.status(400).json({
                message: "patientId must be a valid integer"
            })
        }

        const result = await viewMyAppointments(patientId);

        res.status(200).json({
            message: "My Appointments",
            data: result
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}


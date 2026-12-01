import AppDataSource from "../config/data-sorce.js";
import { Appointment } from "../entities/appointments.js";
import { doctorRepository } from "./auth.repository.js";
import { patientRepository } from "./patient.repository.js";
import { AppointmentStatus } from "../entities/appointments.js";

interface appointementDetails {
    doctorId: number,
    patientId: number,
    appointmentDate: string,
    meetingTime: string,
    endingTime: string
}

export const appointementRepository = AppDataSource.getRepository(Appointment);

export const findDoctorById = async (doctorId : number) => {
    return await doctorRepository.findOne({
        where : {
            id : doctorId
        }
    })
}

export const findPatientById = async (patientId : number) => {
    return await patientRepository.findOne({
        where : {
            id : patientId
        }
    })
}

export const findActiveAppointmentByDoctorAndPatient = async (doctorId: number, patientId: number) => {
    return await appointementRepository.findOne({
        where: {
            doctorId,
            patientId,
            appointmentStatus: AppointmentStatus.ACTIVE // 👈 Check the status directly in the database
        }
    });
};

export const findAppointmentByAptId = async (id: number) => {
    return await appointementRepository.findOne({
        where : {id}
    })
}

export const findBookedSlot = async (meetingTime: string, endingTime: string) => {
    return await appointementRepository.findOne({
        where: {
            meetingTime,
            endingTime
        }
    })
}

export const createAppointment = async (appointementData: appointementDetails) => {
    
    return await appointementRepository.save(appointementData);
}

export const getAppointments = async () => {
    return await appointementRepository.find({
        relations : {
            doctor: true,
            patient: true
        },
        order : {
            createdAt : "DESC"
        }
    });
}

export const getBookedSlots = async (doctorId: number, appointmentDate: string) => {
    return await appointementRepository.find({
        where: {
            doctor: {id: doctorId},
            appointmentDate: new Date(appointmentDate)
        },
        select: {
            id: true,
            meetingTime: true,
            endingTime: true
        },
        order: {
            meetingTime: "ASC"
        }
    })
}

export const getAppointmentById = async (id: number) => {
    return await appointementRepository.findOne({
        where: {
            id
        } ,
        relations : {
            patient: true,
            doctor: true
        }
    })
}

export const deleteAppointment = async (id: number) => {
    return await appointementRepository.softDelete({id});
}

export const updateAppointment = async (id: number, status: AppointmentStatus) => {

    const appointement = await findAppointmentByAptId(id);

    if (!appointement) {
        throw new Error("Appointment not found")
    }

    if (!Object.values(AppointmentStatus).includes(status)) {
        throw new Error("Given status value doesnt exist.")
    }

    appointement.appointmentStatus = status

    return await appointementRepository.save(appointement);
}

export const getMyAppointmentsByPatientId = async (patientId: number) => {
    return await appointementRepository.find({
        where: {
            patientId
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


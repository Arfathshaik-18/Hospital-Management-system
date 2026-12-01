import { Doctor, DoctorStatus } from "../entities/doctor.js";
import { 
    findDoctorByMobile,
    findDoctorById, 
    addDoctor,
    getDoctors ,
    getDoctor,
    deleteDoctor,
    updateDoctor,
    searchDoctor,
    updateDoctorStatus,
    getMyAppointments,
    findDoctorByDoctorId,
    updateDoctorProfile,
    updateScheduleTime
} from "../repositories/doctor.repository.js";

interface doctorDataInterface {

    name: string,
    email: string,
    password: string,
    specialization: string,
    experiance: number,
    mobile: string,
    startDay: string,
    endDay: string,
    startTime: string,
    endTime: string

}

const dayNumbers : Record<string, number> = {
    "sunday" : 0,
    "monday" : 1,
    "tuesday" : 2,
    "wednesday" : 3,
    "thursday" : 4,
    "friday" : 5,
    "saturday": 6
}

export const createDoctor = async (doctorData: doctorDataInterface) => {

    const existingDoctor = await findDoctorByMobile(doctorData.mobile!);

    const startDayNum = dayNumbers[doctorData.startDay.toLowerCase()]
    const endDayNum = dayNumbers[doctorData.endDay.toLowerCase()]

    if (existingDoctor) {
        throw new Error("Doctor already exists")
    }

    if (startDayNum === endDayNum) {
        throw new Error("start day and end day cant be same.")
    }

    if (startDayNum > endDayNum) {
        throw new Error("start day can't come after end day")
    }

    if (doctorData.startTime >= doctorData.endTime) {
        throw new Error("Start time cant be after or at end time")
    }

    return await addDoctor(doctorData);
}

export const viewDoctors = async () => {
    return await getDoctors();
}

export const viewDoctor = async (id : number) => {
    return await getDoctor(id)
}

export const removeDoctor = async (id : number) => {
    
    const result = await deleteDoctor(id)

    if (result.affected === 0) {
        throw new Error("User not found")
    }

    return result
}

export const editDoctor = async (id : number, doctorData: Partial<Doctor>) => {

    const doctor = await findDoctorById(id);

    if (!doctor) {
        throw new Error("Doctor not found")
    }

    return await updateDoctor(id, doctorData);
}

export const editScheduleTime = async (id: number, doctorData: doctorDataInterface) => {


    const startDayNum = dayNumbers[doctorData.startDay.toLowerCase()]
    const endDayNum = dayNumbers[doctorData.endDay.toLowerCase()]

    if (startDayNum === endDayNum) {
        throw new Error("start day and end day cant be same.")
    }

    if (startDayNum > endDayNum) {
        throw new Error("start day can't come after end day")
    }

    if (doctorData.startTime >= doctorData.endTime) {
        throw new Error("Start time cant be after or at end time")
    }

    return await updateScheduleTime(id, doctorData);

}

export const editDoctorProfile = async (id: number, doctorData: Partial<Doctor>) => {

    const doctor = await findDoctorById(id);

    if (!doctor) {
        throw new Error("Doctor not found")
    }

    return await updateDoctorProfile(id, doctorData);
}

export const filterDoctor = async (name? : string, specialization? : string) => {
    return await searchDoctor(name, specialization);
}

export const changeDoctorStatus = async (id: number, status: DoctorStatus) => {
    return await updateDoctorStatus(id, status);
}

export const viewMyAppointments = async (doctorId: number) => {

    const doctor = await findDoctorByDoctorId(doctorId);

    if (!doctor) {
        throw new Error("Doctor doesnt exist")
    }

    return await getMyAppointments(doctorId);
}

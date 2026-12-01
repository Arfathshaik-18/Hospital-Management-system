import { AppointmentStatus } from "../entities/appointments.js";
import {
    findDoctorById,
    findPatientById,
    findActiveAppointmentByDoctorAndPatient,
    createAppointment,
    getAppointments,
    getAppointmentById,
    deleteAppointment,
    updateAppointment,
    getMyAppointmentsByPatientId,
    findBookedSlot,
    getBookedSlots
} from "../repositories/appointement.repository.js";

interface appointementDetails {
    doctorId: number,
    patientId: number,
    appointmentDate: string,
    meetingTime: string,
    endingTime: string
}

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const convertToMinutes = (time: string) => {

    const [hours, minutes] = time.split(":").map(Number);
    const totalMinutes = (hours * 60) + minutes
    return totalMinutes

}

export const addAppointment = async (appointmentData: appointementDetails) => {

    //checking if doctor present
    const existingDoctor = await findDoctorById(appointmentData.doctorId);

    if (!existingDoctor) {
        throw new Error("Doctor not found")
    }

    //checking if doctor is available
    if (existingDoctor.status !== "Active") {
        throw new Error("Doctor is on leave")
    }

    //checking if patient is available
    const existingPatient = await findPatientById(appointmentData.patientId);

    if (!existingPatient) {
        throw new Error("Patient not found")
    }

    //Doctor Availability Days Check
    const meetingDateObj = new Date(appointmentData.appointmentDate);
    const dayNumber = meetingDateObj.getDay();
    const meetingDay = dayNames[dayNumber]

    const doctorStartDayIndex = dayNames.indexOf(existingDoctor.startDay)
    const doctorEndDayIndex = dayNames.indexOf(existingDoctor.endDay)

    let isDoctorAvailable = false

    if (doctorStartDayIndex <= doctorEndDayIndex) {
        isDoctorAvailable = (dayNumber >= doctorStartDayIndex) && (dayNumber <= doctorEndDayIndex)
    } else {
        isDoctorAvailable = (dayNumber >= doctorStartDayIndex) || (dayNumber <= doctorEndDayIndex)
    }

    if (!isDoctorAvailable) {
        throw new Error(`Doctor is not available on ${meetingDay}. His availability is from ${dayNames[doctorStartDayIndex]} to ${dayNames[doctorEndDayIndex]}`)
    }

    //Doctor Availability Time Check
    const doctorAvailableStartTime = convertToMinutes(existingDoctor.startTime)
    const doctorAvailableEndTime = convertToMinutes(existingDoctor.endTime)

    const appStartTime = convertToMinutes(appointmentData.meetingTime)
    const appEndTime = convertToMinutes(appointmentData.endingTime)

    let isPresent = false;

    if (appStartTime < appEndTime) {

        if (doctorAvailableStartTime < doctorAvailableEndTime) {

            let con1 = (appStartTime >= doctorAvailableStartTime) && (appStartTime <= doctorAvailableEndTime)
            let con2 = (appEndTime >= doctorAvailableStartTime) && (appEndTime <= doctorAvailableEndTime)

            isPresent = con1 && con2

        } else {

            let con1 = (appStartTime >= doctorAvailableStartTime) || (appStartTime <= doctorAvailableEndTime)
            let con2 = (appEndTime >= doctorAvailableStartTime) || (appEndTime <= doctorAvailableEndTime)

            isPresent = con1 && con2

        }
    }

    if (!isPresent) {
        throw new Error(`Doctor is unavailable from ${appointmentData.meetingTime} to ${appointmentData.endingTime}. He will be present from ${existingDoctor.startTime} to ${existingDoctor.endTime}`)
    }

    //Checking if slot booked
    const existingSlot = await findBookedSlot(appointmentData.meetingTime, appointmentData.endingTime);

    if (existingSlot) {
        throw new Error("Appointment was booked on that time .Please select other time")
    }

    //check for active appointments
    const activeAppointment = await findActiveAppointmentByDoctorAndPatient(
        appointmentData.doctorId,
        appointmentData.patientId
    );

    if (activeAppointment) {
        throw new Error("You can't make an appointment with the same doctor until your current one is completed or cancelled.");
    }

    return await createAppointment(appointmentData);
}

export const viewBookedSlots = async (doctorId: number, appointmentDate: string) => {

    if (!doctorId || !appointmentDate) {
        throw new Error("Doctor ID and target date are required parameters.");
    }

    const bookedSlots = await getBookedSlots(doctorId, appointmentDate)

    return bookedSlots.map(appointment => ({
        id: appointment.id,
        meetingTime: appointment.meetingTime,
        endingTime: appointment.endingTime
    }));

}

export const viewAppointments = async () => {
    return await getAppointments();
}

export const viewAppointment = async (id: number) => {
    return await getAppointmentById(id);
}

export const removeAppointment = async (id: number) => {
    const result = await deleteAppointment(id);

    if (result.affected === 0) {
        throw new Error("Appointment not found")
    }

    return result;
}

export const changeStatus = async (id: number, status: AppointmentStatus) => {
    return await updateAppointment(id, status);
}

export const viewMyAppointments = async (patientId: number) => {

    const patient = await findPatientById(patientId);

    if (!patient) {
        throw new Error("Patient not found")
    }

    return await getMyAppointmentsByPatientId(patientId);
}


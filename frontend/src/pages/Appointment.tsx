import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { getDoctor } from "@/slices/doctor.slice"
import { AppDispatch, RootState } from "@/store/store"
import { CalendarCheck, Stethoscope, Briefcase, Award, Activity, CalendarClock, Clock, LogIn, ShieldAlert } from "lucide-react"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate, useParams } from "react-router-dom"

import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { getBookedSlots } from "@/slices/appointment.slice"
import { bookAppointment } from "@/slices/patient.slice"

export interface SlotItem {
    label: string;      // What the user sees (e.g., "06:00 - 06:30")
    startTime: string;  // Sent to database (e.g., "06:00")
    endTime: string;    // Sent to database (e.g., "06:30")
}

export const generateTimeSlots = (): SlotItem[] => {
    const slots: SlotItem[] = [];

    // Start at 6:00 AM (6 hours * 60 minutes = 360)
    // End at 12:00 AM Midnight (24 hours * 60 minutes = 1440)
    const startMinutes = 0 * 60;
    const endMinutes = 24 * 60;
    const interval = 30; // 30-minute chunks

    for (let minutes = startMinutes; minutes < endMinutes; minutes += interval) {
        // Calculate hours and minutes for the start of the slot
        const startHour = Math.floor(minutes / 60);
        const startMin = minutes % 60;

        // Calculate hours and minutes for the end of the slot (+30 mins)
        const endHour = Math.floor((minutes + interval) / 60);
        const endMin = (minutes + interval) % 60;

        // Turn raw numbers into clean strings (e.g., 6 and 0 becomes "06:00")
        const startTimeStr = `${String(startHour).padStart(2, '0')}:${String(startMin).padStart(2, '0')}`;
        const endTimeStr = `${String(endHour).padStart(2, '0')}:${String(endMin).padStart(2, '0')}`;

        // Push this clean window object into our list array
        slots.push({
            label: `${startTimeStr} - ${endTimeStr}`,
            startTime: startTimeStr,
            endTime: endTimeStr
        });
    }

    return slots;
};

const Appointment = () => {

    const { id } = useParams()
    const { doctorId } = useParams()

    const dispatch = useDispatch<AppDispatch>()
    const navigate = useNavigate()

    const slotItems = generateTimeSlots();

    const bookedSlots = useSelector(
        (state: RootState) => state.appointment.slots
    )

    const user = useSelector(
        (state: RootState) => state.auth.user
    )

    const [appointmentDate, setAppointmentDate] = useState('');
    const [meetingTime, setMeetingTime] = useState('');
    const [endingTime, setEndingTime] = useState('');

    const [selectedSlotIndex, setSelectedSlotIndex] = useState("");

    const getStatusStyles = (status?: string) => {
        switch (status) {
            case "Active":
                return "bg-emerald-50 text-emerald-700 border-emerald-200";
            case "On Leave":
                return "bg-amber-50 text-amber-700 border-amber-200";
            default:
                return "bg-slate-50 text-slate-600 border-slate-200";
        }
    };

    const doctor = useSelector(
        (state: RootState) => state.doctor.doctor
    )

    useEffect(() => {
        if (id) {
            dispatch(
                getDoctor(Number(id))
            )
        }
    }, [id, dispatch])

    useEffect(() => {
        if (doctorId && appointmentDate) {
            dispatch(
                getBookedSlots({
                    doctorId: Number(doctorId),
                    appointmentDate: appointmentDate
                })
            );

            // Reset slot selection dropdown if they change the day
            setSelectedSlotIndex("");
            setMeetingTime("");
            setEndingTime("");
        }
    }, [appointmentDate, id, dispatch]);

    const handleSelectChange = (e: any) => {
        const chosenNumber = e.target.value;
        setSelectedSlotIndex(chosenNumber); // Save the choice number

        if (chosenNumber !== "") {
            // Find the slot data using its position number in our list
            const chosenSlot = slotItems[Number(chosenNumber)];

            // This automatically fills your text input fields!
            setMeetingTime(chosenSlot.startTime);
            setEndingTime(chosenSlot.endTime);
        } else {
            // If they pick the empty option, clear the text boxes
            setMeetingTime('');
            setEndingTime('');
        }
    };

    const handleSubmit = async (e: any) => {

        e.preventDefault();

        if (!appointmentDate) {
            alert("Please select an appointment date first.");
            return;
        }

        if (!selectedSlotIndex || !meetingTime || !endingTime) {
            alert("Please select an available time slot from the dropdown.");
            return;
        }

        if (!doctorId) {
            alert("Doctor ID is missing from the URL path.");
            return;
        }

        try {

            await dispatch(
                bookAppointment({
                    doctorId: Number(doctorId),
                    appointmentDate,
                    meetingTime,
                    endingTime,
                })
            ).unwrap();

            alert("Appointment booked successfully!");

            navigate('/my-appointments')

            // Clear inputs on success
            setSelectedSlotIndex("");
            setMeetingTime("");
            setEndingTime("");

        } catch (err: any) {
            console.error("Server catch error block:", err);
            // Fallback to update an inline error message block frame
            alert(err || "Problem while booking appointment");
        }
    };

     if (!user) {
        return (
            <div className="flex flex-col items-center justify-center w-full min-h-screen bg-slate-50 px-4">
                <div className="bg-white border border-slate-200 rounded-2xl p-8 max-w-sm w-full shadow-md text-center">
                    <div className="mx-auto w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500 mb-4">
                        <ShieldAlert className="w-6 h-6" />
                    </div>

                    <h2 className="text-xl font-bold text-slate-900 tracking-tight">Access Restricted</h2>
                    <p className="text-sm text-slate-500 mt-2 mb-6 leading-relaxed">
                        Please log in to your account first to look up and manage your scheduled appointments.
                    </p>

                    {/* Clean Outline Login Action Button */}
                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                        className="w-full flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-indigo-600 bg-transparent border border-indigo-600 rounded-xl hover:bg-indigo-50 active:bg-indigo-100 transition-all duration-200 tracking-wide"
                    >
                        <LogIn className="w-4 h-4" />
                        Login Now
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="mt-25 mb-5">

            <div className="flex mt-5 ml-5">
                <CalendarCheck className="h-20 w-25" />
                <div>
                    <h1 className="text-3xl font-bold mt-1">Book Appointment</h1>
                    <p className="font-sans text-md text-slate-500 mt-1">
                        Make an appointment with doctor and choose your preferred time slot.
                    </p>
                </div>
            </div>

            <div className="flex w-330 gap-10 mt-8">

                {/* FIRST CARD */}
                <Card className="w-full max-w-xl ml-10 bg-white border border-slate-100 shadow-md shadow-slate-100/50 rounded-2xl p-6">
                    {/* Header Profile Section */}
                    <div className="flex justify-between items-start border-b border-slate-100 pb-4 mb-4">
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                                {doctor?.name || "Dr. Professional"}
                            </h2>
                            <div className="flex items-center gap-1.5 text-indigo-600 font-medium text-sm mt-0.5">
                                <Stethoscope className="w-4 h-4" />
                                <span>{doctor?.specialization || "General Physician"}</span>
                            </div>
                        </div>

                        {/* Status Badge */}
                        <span className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full border ${getStatusStyles(doctor?.status)}`}>
                            <Activity className="w-3 h-3" />
                            {doctor?.status || "Active"}
                        </span>
                    </div>

                    {/* Info Details Grid */}
                    <div className="space-y-3.5">
                        {/* Experience Row */}
                        <div className="flex items-center gap-3 text-slate-600">
                            <div className="p-2 bg-slate-50 rounded-lg text-slate-500">
                                <Briefcase className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400 leading-none">Experience</p>
                                <p className="text-sm font-semibold text-slate-700 mt-0.5">{doctor?.experiance ?? 0} Years</p>
                            </div>
                        </div>

                        {/* Days Availability Row */}
                        <div className="flex items-center gap-3 text-slate-600">
                            <div className="p-2 bg-slate-50 rounded-lg text-slate-500">
                                <Award className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400 leading-none">Working Days</p>
                                <p className="text-sm font-semibold text-slate-700 mt-0.5">
                                    {doctor?.startDay && doctor?.endDay ? `${doctor.startDay} - ${doctor.endDay}` : "Not Scheduled"}
                                </p>
                            </div>
                        </div>

                        {/* Timings Row */}
                        <div className="flex items-center gap-3 text-slate-600">
                            <div className="p-2 bg-slate-50 rounded-lg text-slate-500">
                                <CalendarClock className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400 leading-none">Available Hours</p>
                                <p className="text-sm font-semibold text-slate-700 mt-0.5">
                                    {doctor?.startTime && doctor?.endTime ? `${doctor.startTime.slice(0, 5)} - ${doctor.endTime.slice(0, 5)}` : "Not Available"}
                                </p>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* SECOND CARD */}
                <Card className="w-full max-w-2xl bg-white border border-slate-100 shadow-md shadow-slate-100/50 rounded-2xl p-6">

                    <h1 className="text-xl font-bold">Appointment Details</h1>
                    <Separator />

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <Field>
                            <FieldLabel htmlFor="appointmentDate">Appointment Date</FieldLabel>
                            <Input
                                id="appointmentDate"
                                value={appointmentDate}
                                type="date"
                                placeholder="2026-10-22"
                                onChange={(e) => setAppointmentDate(e.target.value)}
                                required
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="timeSlot" className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-indigo-500" /> Choose Time Slot
                            </FieldLabel>

                            <div className="relative">
                                <select
                                    id="timeSlot"
                                    required
                                    value={selectedSlotIndex}
                                    onChange={handleSelectChange}
                                    disabled={!appointmentDate}
                                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 font-medium focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:outline-none transition appearance-none cursor-pointer disabled:bg-slate-50 disabled:cursor-not-allowed"
                                >
                                    <option value="">
                                        {appointmentDate ? "-- Choose a 30-minute window --" : "⚠️ Please select a date first"}
                                    </option>

                                    {slotItems.map((slot, index) => {
                                        // --- CHECK 1: Is this slot already booked in the database? ---
                                        const isAlreadyBooked = bookedSlots.some((booked: any) =>
                                            booked.meetingTime?.startsWith(slot.startTime)
                                        );

                                        // --- CHECK 2: Is the doctor working on this Day of the Week? ---
                                        let isDoctorWorkingDay = true;
                                        if (appointmentDate && doctor?.startDay && doctor?.endDay) {
                                            const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

                                            // Get the day name for the user's selected calendar date
                                            const chosenDateObj = new Date(appointmentDate);
                                            const chosenDayIndex = chosenDateObj.getDay(); // 0 (Sun) to 6 (Sat)

                                            const doctorStartIdx = dayNames.indexOf(doctor.startDay);
                                            const doctorEndIdx = dayNames.indexOf(doctor.endDay);

                                            if (doctorStartIdx <= doctorEndIdx) {
                                                isDoctorWorkingDay = (chosenDayIndex >= doctorStartIdx) && (chosenDayIndex <= doctorEndIdx);
                                            } else {
                                                // Handles shifts wrapping around weekends (e.g., Friday to Monday)
                                                isDoctorWorkingDay = (chosenDayIndex >= doctorStartIdx) || (chosenDayIndex <= doctorEndIdx);
                                            }
                                        }

                                        // --- CHECK 3: Is this specific time slot within the doctor's hours? ---
                                        let isWithinDoctorHours = true;
                                        if (doctor?.startTime && doctor?.endTime) {
                                            // Remove trailing seconds from database string if present (e.g., "09:00:00" -> "09:00")
                                            const docStart = doctor.startTime.slice(0, 5);
                                            const docEnd = doctor.endTime.slice(0, 5);

                                            if (docStart < docEnd) {
                                                isWithinDoctorHours = (slot.startTime >= docStart) && (slot.endTime <= docEnd);
                                            } else {
                                                // Handles overnight hour shifts (e.g., 22:00 to 02:00)
                                                isWithinDoctorHours = (slot.startTime >= docStart) || (slot.endTime <= docEnd);
                                            }
                                        }

                                        // Combine both rules to check general availability
                                        const isDoctorUnavailable = !isDoctorWorkingDay || !isWithinDoctorHours;

                                        // Final Master Disable Status Rule
                                        const shouldDisable = isAlreadyBooked || isDoctorUnavailable;

                                        // Generate contextual text feedback labels dynamically
                                        let statusLabel = "";
                                        if (isAlreadyBooked) {
                                            statusLabel = "— (Booked 🚫)";
                                        } else if (!isDoctorWorkingDay) {
                                            statusLabel = "— (Doctor Off-Duty 💤)";
                                        } else if (!isWithinDoctorHours) {
                                            statusLabel = "— (Outside Available Hours ⏳)";
                                        }

                                        return (
                                            <option
                                                key={slot.label}
                                                value={index}
                                                disabled={shouldDisable}
                                                className={shouldDisable ? "text-slate-300 italic bg-slate-50" : "text-slate-700"}
                                            >
                                                {slot.label} {statusLabel}
                                            </option>
                                        );
                                    })}
                                </select>

                                
                            </div>


                        </Field>

                        {/* 2. AUTO-POPULATED TIME FIELDS */}
                        <div className="flex gap-3 mt-3">
                            <Field className="flex-1">
                                <FieldLabel htmlFor="meetingTime" className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                                    Meeting Time
                                </FieldLabel>
                                <Input
                                    id="meetingTime"
                                    value={meetingTime}
                                    type="text"
                                    placeholder="06:00:00"
                                    onChange={(e) => setMeetingTime(e.target.value)}
                                    required
                                    className="bg-slate-50 border-slate-200 text-slate-700 focus:ring-indigo-500/10"
                                />
                            </Field>

                            <Field className="flex-1">
                                <FieldLabel htmlFor="endingTime" className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                                    Ending Time
                                </FieldLabel>
                                <Input
                                    id="endingTime"
                                    value={endingTime}
                                    type="text"
                                    placeholder="13:00:00"
                                    onChange={(e) => setEndingTime(e.target.value)}
                                    required
                                    className="bg-slate-50 border-slate-200 text-slate-700 focus:ring-indigo-500/10"
                                />
                            </Field>
                        </div>

                        <Button
                            type="submit"
                            className="w-full py-2.5 px-4 rounded-xl font-semibold text-sm text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300"
                        >
                            Confirm booking Appointment
                        </Button>

                    </form>



                </Card>

            </div>


        </div>
    )
}

export default Appointment
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Stethoscope, ArrowLeft, Calendar, CircleCheck, User, Phone, CalendarDays, Clock } from "lucide-react"
import { useNavigate, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/store/store"
import { useEffect } from "react"
import { getAppointment } from "@/slices/appointment.slice"

const AppointmentDetails = () => {

    const {id} = useParams()

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const appointment = useSelector(
        (state : RootState) => state.appointment.appointment
    )

    useEffect(() => {
        if (id) {
            dispatch(getAppointment(Number(id)))
        }
    }, [id, dispatch])
    
    return (
        <div className="bg-slate-50 pt-27 px-7 pb-10 w-full min-h-screen">

            {/* Header */}
            <div className="mb-6 flex items-center justify-between">

                <div className="flex items-center gap-3">

                    <Button
                        type="button"
                        onClick={() => navigate(-1)}
                        variant="ghost"
                        size="icon"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Button>

                    <div>

                        <h1 className="text-2xl font-semibold text-slate-900">
                            Appointment Details
                        </h1>

                        <p className="text-sm text-slate-500">
                            View patient & doctor appointments information
                        </p>

                    </div>

                </div>

            </div>

            {/* User Summary */}
            <Card className="mb-6 border-0 shadow-sm">
                <CardContent className="p-6 ml-10">
                    <div className="flex items-center gap-5">
                        {/* Dynamic Icon Wrapper */}
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-50">
                            <CalendarDays className="h-10 w-10 text-amber-600" />
                        </div>

                        <div>
                            {/* Patient  */}
                            <h2 className="text-2xl font-semibold text-slate-900">
                                Appointment #{appointment?.id}
                            </h2>

                            {/* Doctor and Patient info */}
                            <p className="mt-1 text-sm text-slate-500">
                                Patient: <span className="font-medium text-slate-700">{appointment?.patient.name}</span> • Dr. {appointment?.doctor.name}
                            </p>

                            {/* Date, Time, and Status details */}
                            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-600">
                                <div className="flex items-center gap-1.5">
                                    <Calendar className="h-4 w-4 text-slate-400" />
                                    <span>{appointment?.appointmentDate}</span>
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <Clock className="h-4 w-4 text-slate-400" />
                                    <span>{appointment?.meetingTime}</span>
                                </div>

                                {/* Dynamic Status Indicator */}
                                {(appointment?.appointmentStatus === "Active") && (
                                    <div className="flex items-center gap-2  font-medium text-green-500">
                                    <CircleCheck className="h-4 w-4 text-green-500" />
                                    <span>{appointment?.appointmentStatus}</span>
                                </div>
                                )}

                                {(appointment?.appointmentStatus === "Scheduled") && (
                                    <div className="flex items-center gap-2  font-medium text-amber-500">
                                    <CircleCheck className="h-4 w-4 text-amber-500" />
                                    <span>{appointment?.appointmentStatus}</span>
                                </div>
                                )}

                                {(appointment?.appointmentStatus === "Completed") && (
                                    <div className="flex items-center gap-2  font-medium text-blue-500">
                                    <CircleCheck className="h-4 w-4 text-blue-500" />
                                    <span>{appointment?.appointmentStatus}</span>
                                </div>
                                )}

                                {(appointment?.appointmentStatus === "Cancelled") && (
                                    <div className="flex items-center gap-2  font-medium text-red-500">
                                    <CircleCheck className="h-4 w-4 text-red-500" />
                                    <span>{appointment?.appointmentStatus}</span>
                                </div>
                                )}
                                
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Details */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                {/* Personal Information */}
                <Card className="border-0 shadow-sm lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="text-lg">
                            Appointment Information
                        </CardTitle>
                    </CardHeader>

                    <CardContent>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                            {/* Patient Name */}
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-slate-100 p-3">
                                    <User className="h-5 w-5 text-slate-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">
                                        Patient Name
                                    </p>
                                    <p className="font-medium text-slate-900">
                                        {appointment?.patient.name}
                                    </p>
                                </div>
                            </div>

                            {/* Assigned Doctor */}
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-slate-100 p-3">
                                    <Stethoscope className="h-5 w-5 text-slate-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">
                                        Assigned Doctor
                                    </p>
                                    <p className="font-medium text-slate-900">
                                        Dr. {appointment?.doctor.name}
                                    </p>
                                </div>
                            </div>

                            {/* Appointment Date & Time */}
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-slate-100 p-3">
                                    <Clock className="h-5 w-5 text-slate-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">
                                        Date & Time
                                    </p>
                                    <p className="font-medium text-slate-900">
                                        {appointment?.appointmentDate} at {appointment?.meetingTime}
                                    </p>
                                </div>
                            </div>

                            {/* Consultation Mode / Type */}
                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-slate-100 p-3">
                                    <Phone className="h-5 w-5 text-slate-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">
                                        Patient Mobile number
                                    </p>
                                    <p className="font-medium text-slate-900">
                                        {appointment?.patient.phoneNumber}
                                    </p>
                                </div>
                            </div>

                        </div>
                    </CardContent>
                </Card>

                {/* Account Information */}
                <Card className="border-0 shadow-sm">

                    <CardHeader>

                        <CardTitle className="text-lg">
                            Appointment Time & Date Information
                        </CardTitle>

                    </CardHeader>

                    <CardContent>

                        <div className="space-y-6">


                            {/* Created On */}
                            <div className="flex items-center gap-4">

                                <div className="rounded-lg bg-slate-100 p-3">

                                    <CalendarDays className="h-5 w-5 text-slate-600" />

                                </div>

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Appointment Created On
                                    </p>

                                    <p className="font-medium text-slate-900">
                                        {appointment?.appointmentDate}
                                    </p>

                                </div>

                            </div>

                            {/* Available Time */}
                            <div className="flex items-center gap-4">

                                <div className="rounded-lg bg-slate-100 p-3">

                                    <Clock className="h-5 w-5 text-slate-600" />

                                </div>

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Meeting Time
                                    </p>

                                    <p className="font-medium text-slate-900">
                                        {appointment?.meetingTime}
                                    </p>

                                </div>

                            </div>

                        </div>

                    </CardContent>

                </Card>

            </div>

        </div>
    )
}

export default AppointmentDetails
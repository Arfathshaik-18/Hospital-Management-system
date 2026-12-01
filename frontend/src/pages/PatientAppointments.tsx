import { useNavigate } from "react-router-dom"

import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/store/store"
import { useEffect } from "react"

import { Calendar, Clock, LogIn, ShieldAlert } from "lucide-react"
import { getMyAppointments } from "@/slices/patient.slice"

const PatientAppointments = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const appointments = useSelector(
        (state: RootState) => state.patient.appointments
    )

    const user = useSelector(
        (state: RootState) => state.auth.user
    )

    useEffect(() => {
        dispatch(getMyAppointments())
    }, [dispatch])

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
        <div className="bg-slate-50 pt-27 px-7 pb-10 w-full min-h-screen">

            <header className="flex justify-between">
                <div>
                    <h1 className="font-bold text-2xl">Doctor & Patient Appointment details</h1>
                    <p className="font-sans text-sm text-slate-500 mt-1">Use this dashboard to view patient and doctor appointments, monitor appointment records.</p>
                </div>

            </header>

            <div className="bg-white border border-slate-200 mt-8 rounded-lg shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                <th className="p-4">Patient / Doctor Details</th>
                                <th className="p-4">Date</th>
                                <th className="p-4">Time</th>
                                <th className="p-4">Appointment Status</th>
                                <th></th>
                            </tr>
                        </thead>

                        <tbody
                            className="divide-y divide-slate-100 text-sm"

                        >
                            {appointments.map((apt: any) => (
                                <tr
                                    key={apt.id}
                                    className="hover:bg-slate-50/50 transition-colors"
                                    onClick={() => navigate(`/appointment/${apt.id}`)}
                                >

                                    {/* Patient and Doctor Information */}
                                    <td className="p-4">
                                        <div className="font-semibold text-slate-900">{apt?.patient?.name}</div>
                                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                                            <span className="text-slate-400">Dr.</span> {apt?.doctor?.name}
                                        </div>
                                    </td>

                                    {/* Date & Time layout */}
                                    <td className="p-4 font-medium text-slate-700">
                                        <div className="flex items-center gap-1.5 text-slate-900">
                                            <Calendar className="h-5 w-5 text-slate-400" />
                                            {apt?.appointmentDate}
                                        </div>

                                    </td>

                                    <td className="p-4 font-medium text-slate-700">

                                        <div className="flex items-center gap-1.5 text-md text-slate-900 mt-0.5">
                                            <Clock className="h-5 w-5 text-slate-400" />
                                            {apt?.meetingTime}
                                        </div>
                                    </td>



                                    {/* Dynamic Status Badge */}
                                    <td className="p-4">
                                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${apt.appointmentStatus === "Active"
                                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                            : apt.appointmentStatus === "Scheduled"
                                                ? "bg-orange-50 text-orange-700 border border-orange-200"
                                                : apt.appointmentStatus === "Completed"
                                                    ? "bg-gray-50 text-gray-700 border border-gray-200"
                                                    : "bg-rose-50 text-rose-700 border border-rose-200" // Cancelled
                                            }`}>
                                            <span className={`h-1.5 w-1.5 rounded-full ${apt.appointmentStatus === "Active" ? "bg-emerald-500" :
                                                apt.appointmentStatus === "Scheduled" ? "bg-orange-500" :
                                                    apt.appointmentStatus === "Completed" ? "bg-gray-400" :
                                                        "bg-rose-500" // Cancelled
                                                }`} />
                                            {apt.appointmentStatus}
                                        </span>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default PatientAppointments
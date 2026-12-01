import { useNavigate } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/store/store"
import { useEffect } from "react"
import { deleteAppointment, getAppointments, updateAppointmentStatus } from "@/slices/appointment.slice"

import { CalendarX, Calendar, Clock, Trash, CheckCircle2, XCircle } from "lucide-react"
import { getMyAppointments } from "@/slices/doctor.slice"

const DoctorAppointments = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const appointments = useSelector(
        (state: RootState) => state.doctor.myAppointments
    )

    useEffect(() => {
        dispatch(getMyAppointments())
    }, [dispatch])

    const handleDelete = async (e: any, id: number) => {
        e.preventDefault();

        if (window.confirm("Are you sure you want to delete this appointment?")) {
            try {
                // 1. Wait for the delete action to completely finish on the backend
                await dispatch(deleteAppointment(id)).unwrap();

                // 2. Refresh the list only AFTER the delete is successful
                dispatch(getMyAppointments());
            } catch (error) {
                console.error("Failed to delete appointment:", error);
            }
        }
    }

    const handleStatus = async (
        id: number,
        status: "Active" | "Scheduled" | "Completed" | "Cancelled"
    ) => {
        const newStatus = status === "Active" ? "Scheduled"
            : status === "Scheduled" ? "Completed" : "Cancelled";

        try {
            // 1. Wait for the status update action to finish on the backend
            await dispatch(
                updateAppointmentStatus({
                    id,
                    status: newStatus
                })
            ).unwrap(); // 👈 Added 'await' here so it actually waits

            // 2. Refresh the list immediately to show the new status
            dispatch(getMyAppointments());
        } catch (error) {
            console.error("Failed to update status:", error);
        }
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
                                <th className="p-4 w-16">App.ID</th>
                                <th className="p-4">Patient / Doctor Details</th>
                                <th className="p-4">Date & Time</th>
                                <th className="p-4">Appointment Status</th>
                                <th className="p-4 text-center w-40">Change Status</th>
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
                                    {/* Serial Number */}
                                    <td className="p-4 font-mono text-slate-400">{apt?.id}</td>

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
                                            <Calendar className="h-3.5 w-3.5 text-slate-400" />
                                            {apt?.appointmentDate}
                                        </div>
                                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                                            <Clock className="h-3 w-3 text-slate-400" />
                                            {apt?.meetingTime}
                                        </div>
                                    </td>



                                    {/* Dynamic Status Badge */}
                                    <td className="p-4">
                                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${apt?.appointmentStatus === "Active"
                                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                            : apt?.appointmentStatus === "Scheduled"
                                                ? "bg-orange-50 text-orange-700 border border-orange-200"
                                                : apt?.appointmentStatus === "Completed"
                                                    ? "bg-gray-50 text-gray-700 border border-gray-200"
                                                    : "bg-rose-50 text-rose-700 border border-rose-200" // Cancelled
                                            }`}>
                                            <span className={`h-1.5 w-1.5 rounded-full ${apt?.appointmentStatus === "Active" ? "bg-emerald-500" :
                                                apt?.appointmentStatus === "Scheduled" ? "bg-orange-500" :
                                                    apt?.appointmentStatus === "Completed" ? "bg-gray-400" :
                                                        "bg-rose-500" // Cancelled
                                                }`} />
                                            {apt?.appointmentStatus}
                                        </span>
                                    </td>

                                    {/* Status changing button */}
                                    <td className="p-4 text-center">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation(),
                                                    handleStatus(apt.id, apt.appointmentStatus)
                                            }}
                                            disabled={apt.appointmentStatus === "Cancelled"}
                                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold border shadow-sm transition-colors ${apt?.appointmentStatus === "Active"
                                                ? "bg-white text-orange-600 border-orange-200 hover:bg-orange-50" // Active -> Action to Schedule
                                                : apt?.appointmentStatus === "Scheduled"
                                                    ? "bg-white text-emerald-600 border-emerald-200 hover:bg-emerald-50" // Scheduled -> Action to Finish
                                                    : apt?.appointmentStatus === "Completed" ? "bg-rose-100 text-rose-400 border-rose-200  shadow-none" // Completed / Cancelled

                                                        : "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed shadow-none" // Completed / Cancelled
                                                }`}
                                        >
                                            {apt?.appointmentStatus === "Active" ? (
                                                <>
                                                    <CheckCircle2 className="h-3.5 w-3.5" /> Schedule
                                                </>
                                            ) : apt?.appointmentStatus === "Scheduled" ? (
                                                <>
                                                    <CheckCircle2 className="h-3.5 w-3.5" /> Finish
                                                </>
                                            ) : apt?.appointmentStatus === "Completed" ? (
                                                <>
                                                    <XCircle className="h-3.5 w-3.5" /> Cancel
                                                </>
                                            ) : (
                                                <>
                                                    <CalendarX className="h-3.5 w-3.5" /> Cancelled
                                                </>
                                            )}
                                        </button>
                                    </td>

                                    {/* Trash/Delete Action */}
                                    <td>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            onClick={(e) => {
                                                e.stopPropagation(),
                                                    handleDelete(e, apt.id);
                                            }}
                                            className="hover:bg-transparent"
                                        >
                                            <Trash height={35} width={35} className="mr-3" />
                                        </Button>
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

export default DoctorAppointments
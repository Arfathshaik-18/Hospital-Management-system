import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Stethoscope, ArrowLeft, Edit, CircleCheck, Mail, Phone, CalendarDays, Clock } from "lucide-react"
import { useNavigate, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/store/store"
import { useEffect } from "react"
import { getDoctor } from "@/slices/doctor.slice"

const DoctorDetails = () => {

    const { id } = useParams();

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const doctor = useSelector(
        (state: RootState) => state.doctor.doctor
    )

    const user = useSelector(
        (state: RootState) => state.auth.user
    )

    useEffect(() => {

        if (id) {
            dispatch(
                getDoctor(Number(id))
            )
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
                            Doctor Details
                        </h1>

                        <p className="text-sm text-slate-500">
                            View doctor account information
                        </p>

                    </div>

                </div>

                {(user?.role === "Admin") && (
                    <Button
                        type="button"
                        onClick={() =>
                            navigate(`/updateDoctor/${doctor.id}`)
                        }
                        className="flex items-center gap-2 bg-[#1F4E79] hover:bg-[#173A5C] h-11 w-40 text-[18px]"
                    >
                        <Edit className="h-6 w-6 " />
                        Edit Doctor
                    </Button>
                )}


            </div>

            {/* User Summary */}
            <Card className="mb-6 border-0 shadow-sm">

                <CardContent className="p-6 ml-10">

                    <div className="flex items-center gap-5">

                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">

                            <Stethoscope className="h-10 w-10 text-blue-600" />

                        </div>

                        <div>

                            <h2 className="text-2xl font-semibold text-slate-900">
                                {doctor?.name}
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                {doctor?.email}
                            </p>

                            <div className="mt-3 flex items-center gap-4 text-sm">

                                {(doctor?.status === "Active") && (
                                    <div
                                        className={
                                            "flex items-center gap-2 text-green-500"
                                        }
                                    >

                                        <CircleCheck className="h-4 w-4" />

                                        <span>
                                            {doctor?.status}
                                        </span>

                                    </div>
                                )}

                                {(doctor?.status === "On Leave") && (
                                    <div
                                        className={
                                            "flex items-center gap-2 text-yellow-500"
                                        }
                                    >

                                        <CircleCheck className="h-4 w-4" />

                                        <span>
                                            {doctor?.status}
                                        </span>

                                    </div>
                                )}

                                {(doctor?.status === "Inactive") && (
                                    <div
                                        className={
                                            "flex items-center gap-2 text-red-500"
                                        }
                                    >

                                        <CircleCheck className="h-4 w-4" />

                                        <span>
                                            {doctor?.status}
                                        </span>

                                    </div>
                                )}


                            </div>

                            {(user?.role !== "Admin" && user?.role !== "Doctor") && (
                                <Button
                                    className="mt-3"
                                    onClick={() => navigate(`/book-appointment/${doctor.id}`)}
                                >
                                    Make an Appointment
                                </Button>
                            )}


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
                            Personal Information
                        </CardTitle>

                    </CardHeader>

                    <CardContent>

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                            {/* Full Name */}
                            <div className="flex items-center gap-4">

                                <div className="rounded-lg bg-slate-100 p-3">

                                    <Stethoscope className="h-5 w-5 text-slate-600" />

                                </div>

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Full Name
                                    </p>

                                    <p className="font-medium text-slate-900">
                                        {doctor?.name}
                                    </p>

                                </div>

                            </div>

                            {/* Email */}
                            <div className="flex items-center gap-4">

                                <div className="rounded-lg bg-slate-100 p-3">

                                    <Mail className="h-5 w-5 text-slate-600" />

                                </div>

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Email
                                    </p>

                                    <p className="font-medium text-slate-900">
                                        {doctor?.email}
                                    </p>

                                </div>

                            </div>

                            {/* Mobile */}
                            <div className="flex items-center gap-4">

                                <div className="rounded-lg bg-slate-100 p-3">

                                    <Phone className="h-5 w-5 text-slate-600" />

                                </div>

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Mobile Number
                                    </p>

                                    <p className="font-medium text-slate-900">
                                        {doctor?.mobile}
                                    </p>

                                </div>

                            </div>

                            {/* Available Days */}
                            <div className="flex items-center gap-4">

                                <div className="rounded-lg bg-slate-100 p-3">

                                    <CalendarDays className="h-5 w-5 text-slate-600" />

                                </div>

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Availability Days
                                    </p>

                                    <p className="font-medium text-slate-900">
                                        {doctor?.startDay} - {doctor?.endDay}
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
                            Account Information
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
                                        Created On
                                    </p>

                                    <p className="font-medium text-slate-900">
                                        {doctor?.createdAt?.split("T")[0]}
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
                                        Available Time
                                    </p>

                                    <p className="font-medium text-slate-900">
                                        {doctor?.startTime} - {doctor?.endTime}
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

export default DoctorDetails
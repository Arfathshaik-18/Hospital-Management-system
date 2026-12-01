import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Mail, Phone, CalendarDays, User, Locate } from "lucide-react"
import { useNavigate, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/store/store"
import { useEffect } from "react"
import { getPatient } from "@/slices/patient.slice"

const PatientDetails = () => {

    const {id} = useParams();

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const patient = useSelector(
        (state : RootState) => state.patient.patient
    )

    useEffect(() => {
        if (id) {
            dispatch(getPatient(Number(id)))
        }
    },[id, dispatch])

    return (
        <div className="bg-slate-50 pt-27 px-7 pb-10 w-full min-h-screen">

            {/* Header */}
            <div className="mb-6 flex items-center justify-between">

                <div className="flex items-center gap-3">

                    <Button
                        type="button"
                        onClick={() => navigate('/admin/patients')}
                        variant="ghost"
                        size="icon"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Button>

                    <div>

                        <h1 className="text-2xl font-semibold text-slate-900">
                            Patient Details
                        </h1>

                        <p className="text-sm text-slate-500">
                            View patient account information
                        </p>

                    </div>

                </div>


            </div>

            {/* User Summary */}
            <Card className="mb-6 border-0 shadow-sm">

                <CardContent className="p-6 ml-10">

                    <div className="flex items-center gap-5">

                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">

                            <User className="h-10 w-10 text-blue-600" />

                        </div>

                        <div>

                            <h2 className="text-2xl font-semibold text-slate-900">
                                {patient?.name}
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                {patient?.email}
                            </p>


                                <h2 className="text-xl font-semibold text-slate-600">
                                    {patient?.age}
                                </h2>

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

                                    <User className="h-5 w-5 text-slate-600" />

                                </div>

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Full Name
                                    </p>

                                    <p className="font-medium text-slate-900">
                                        {patient?.name}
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
                                        {patient?.email}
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
                                        {patient?.phoneNumber}
                                    </p>

                                </div>

                            </div>

                            {/* Available Days */}
                            <div className="flex items-center gap-4">

                                <div className="rounded-lg bg-slate-100 p-3">

                                    <Locate className="h-5 w-5 text-slate-600" />

                                </div>

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Location
                                    </p>

                                    <p className="font-medium text-slate-900">
                                        {patient?.area}, {patient?.district}, {patient?.state}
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
                                        {patient?.createdAt}
                                    </p>

                                </div>

                            </div>

                            {/* Available Time */}
                            <div className="flex items-center gap-4">

                                <div className="rounded-lg bg-slate-100 p-3">

                                    <User className="h-5 w-5 text-slate-600" />

                                </div>

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Gender
                                    </p>

                                    <p className="font-medium text-slate-900">
                                        {patient?.gender}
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

export default PatientDetails
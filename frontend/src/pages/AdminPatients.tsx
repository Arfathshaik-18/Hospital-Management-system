import { useNavigate } from "react-router-dom"

import { Input } from "@/components/ui/input"


import { Search, Mail } from "lucide-react"
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { getPatients, searchPatient } from "@/slices/patient.slice";

const AdminPatients = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const [searchTerm, setSearchTerm] = useState("");

    const patients = useSelector(
        (state: RootState) => state.patient.patients
    )

    useEffect(() => {
        dispatch(getPatients())
    }, [dispatch])


    const handleSearch = () => {

        if (searchTerm.trim() !== "") {
            dispatch(
                searchPatient({
                    patientName: searchTerm,
                    phoneNumber: searchTerm
                })
            )
        }

    }

    return (
        <div className="bg-slate-50 pt-27 px-7 pb-10 w-full min-h-screen">

            <header className="flex justify-between">
                <div>
                    <h1 className="font-bold text-2xl">Patients Records and Details</h1>
                    <p className="font-sans text-sm text-slate-500 mt-1">Use this dashboard to view and monitor patient profiles and records.</p>
                </div>

            </header>

            <div className="flex flex-row justify-center mt-8 gap-2">

                <div className="relative w-full sm:flex-1 ">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyDown={handleSearch}
                        placeholder="Search by name or mobile number"
                        className="w-full pl-9 pr-4 h-10 rounded-md border border-slate-200 bg-white text-sm shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 transition-all"
                    />
                </div>

            </div>

            <div className="bg-white border border-slate-200 mt-8 rounded-lg shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">

                        <thead>
                            <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                <th className="p-4 w-16">P.ID</th>
                                <th className="p-4">Patient details</th>
                                <th className="p-4">Age</th>
                                <th className="p-4">Gender</th>
                                <th className="p-4">Mobile</th>
                                <th className="p-4">Address</th>
                                <th className="p-4 text-center w-40">State</th>
                                <th>  </th>
                            </tr>
                        </thead>

                        <tbody
                            className="divide-y divide-slate-100 text-sm"
                        >
                            {patients.map((patient: any) => (
                                <tr
                                    key={patient.id}
                                    className="hover:bg-slate-50/50 transition-colors"
                                    onClick={() => navigate(`/patient/${patient.id}`)}
                                >
                                    <td className="p-4 font-mono text-slate-400">{patient.id}</td>
                                    <td className="p-4">
                                        <div className="font-semibold text-slate-900">{patient.name}</div>
                                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                                            <Mail className="h-3 w-3" /> {patient.email}
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="font-semibold text-slate-900">{patient.age}</div>

                                    </td>
                                    <td className="p-4 font-medium text-slate-700">
                                        <div className="flex items-center gap-0.5">
                                            {patient.gender}
                                        </div>
                                    </td>
                                    <td className="p-4 font-medium text-slate-700">
                                        <div className="flex items-center gap-0.5">
                                            {patient.phoneNumber}
                                        </div>
                                    </td>
                                    <td className="p-4 font-medium text-slate-700">
                                        <div className="flex items-center gap-0.5">
                                            {patient.area} , {patient.district}
                                        </div>
                                    </td>
                                    <td className="p-4 text-center">
                                        <div className="font-semibold text-slate-900">{patient.state}</div>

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

export default AdminPatients
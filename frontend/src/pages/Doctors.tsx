import { useNavigate } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { Plus, Search } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/store/store"
import { useEffect, useState } from "react"

import { getDoctors, searchDoctor } from "@/slices/doctor.slice"
import DoctorCard from "@/components/DoctorCard"

const Doctors = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const [searchTerm, setSearchTerm] = useState("");

    const doctors = useSelector(
        (state: RootState) => state.doctor.doctors
    )

    const user = useSelector(
        (state: RootState) => state.auth.user
    )

    useEffect(() => {
        dispatch(getDoctors())
    }, [dispatch])


    const handleSearch = (e: any) => {
        if (searchTerm.trim() !== "") {
            dispatch(
                searchDoctor({
                    name: searchTerm,
                    specialization: searchTerm
                }
                )
            )
        }
    }

    return (
        <div className="bg-slate-50 pt-27 px-7 pb-10 w-full min-h-screen">

            <header className="flex justify-between">
                
                <div>
                    <h1 className="font-bold text-2xl">Doctor Directory & Roster</h1>
                    <p className="font-sans text-sm text-slate-500 mt-1">Use this dashboard to update doctor profiles, configure department appointments, and monitor patients records.</p>
                </div>

                {(user?.role === "Admin") && (
                    <div>
                        <Button onClick={() => navigate('/addDoctor')} className="h-11 w-40 text-[18px] mt-2"> <Plus /> Add Doctor</Button>
                    </div>
                )}

            </header>

            <div className="flex flex-row justify-center mt-8 gap-2">

                <div className="relative w-full sm:flex-1 ">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyDown={handleSearch}
                        placeholder="Search by name or specialization"
                        className="w-full pl-9 pr-4 h-10 rounded-md border border-slate-200 bg-white text-sm shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 transition-all"
                    />
                </div>

            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">

                {doctors
                    .filter((doctor: any) => doctor.role !== "Admin")
                    .map((doctor: any) => (

                        <DoctorCard
                            key={doctor.id}
                            doctor={doctor}
                        />

                    ))}

            </div>
        </div>
    )
}

export default Doctors
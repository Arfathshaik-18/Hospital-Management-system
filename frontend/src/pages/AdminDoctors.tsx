import { useNavigate } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { Plus, Search, Mail, UserX, UserCheck, Trash } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/store/store"
import { useEffect, useState } from "react"

import { deleteDoctor, getDoctors, searchDoctor, updateDoctorStatus } from "@/slices/doctor.slice"

const AdminDoctors = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const [searchTerm, setSearchTerm] = useState("");

  const doctors = useSelector(
    (state: RootState) => state.doctor.doctors
  )

  useEffect(() => {
    dispatch(getDoctors())
  }, [dispatch])

  const handleDelete = (e: any, id: number) => {

    e.preventDefault;
    console.log(id);

    if (window.confirm("Are you sure. You want to delete this doctor?")) {
      dispatch(deleteDoctor(id));
    }

    dispatch(getDoctors())
  }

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

  const handleStatus = async (
    id: number,
    status: "Active" | "On Leave" | "Inactive"
  ) => {

    const newStatus = status === "Active" ? "On Leave" : status === "On Leave" ? "Inactive" : "Active"

    await dispatch(
      updateDoctorStatus({
        id,
        status: newStatus
      })
    )
  }

  return (
    <div className="bg-slate-50 pt-27 px-7 pb-10 w-full min-h-screen">

      <header className="flex justify-between">
        <div>
          <h1 className="font-bold text-2xl">Doctor Directory & Roster</h1>
          <p className="font-sans text-sm text-slate-500 mt-1">Use this dashboard to update doctor profiles, configure department appointments, and monitor patients records.</p>
        </div>
        <div>
          <Button onClick={() => navigate('/addDoctor')} className="h-11 w-40 text-[18px] mt-2"> <Plus /> Add Doctor</Button>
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
            placeholder="Search by name or specialization"
            className="w-full pl-9 pr-4 h-10 rounded-md border border-slate-200 bg-white text-sm shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 transition-all"
          />
        </div>

      </div>

      <div className="bg-white border border-slate-200 mt-8 rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">

            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="p-4 w-16">ID</th>
                <th className="p-4">Doctor details</th>
                <th className="p-4">Department</th>
                <th className="p-4">Mobile</th>
                <th className="p-4">System Status</th>
                <th className="p-4 text-center w-40">Change Status</th>
                <th>  </th>
              </tr>
            </thead>

            <tbody
              className="divide-y divide-slate-100 text-sm"
            >
              {doctors
                .filter((doc: any) => doc.role !== "Admin")
                .map((doc: any) => (
                  <tr
                    key={doc.id}
                    onClick={() => navigate(`/doctor/${doc.id}`)}
                    className="hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="p-4 font-mono text-slate-400">{doc.id}</td>
                    <td className="p-4">
                      <div className="font-semibold text-slate-900">{doc.name}</div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                        <Mail className="h-3 w-3" /> {doc.email}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-100">
                        {doc.specialization}
                      </span>
                    </td>
                    <td className="p-4 font-medium text-slate-700">
                      <div className="flex items-center gap-0.5">
                        {doc.mobile}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${doc.status === "Active"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : doc.status === "On Leave" ? "bg-yellow-50 text-yellow-700 border border-yellow-200"
                          : "bg-rose-50 text-rose-700 border border-rose-200"
                        }`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${doc.status === "Active" ? "bg-emerald-500" :
                          doc.status === "On Leave" ? "bg-yellow-500" :
                            "bg-rose-200"
                          }`} />
                        {doc.status}
                      </span>
                    </td>

                    <td className="p-4 text-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation(),
                            handleStatus(doc.id, doc.status)
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold border shadow-sm transition-colors ${doc.status === "Active"
                          ? "bg-amber-50 text-yellow-600 border-yellow-200 hover:bg-yellow-50"
                          : doc.status === "On Leave" ? "bg-white text-rose-600 border-rose-200 hover:bg-rose-50"
                            : "bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700"
                          }`}
                      >
                        {doc.status === "Active" ? (
                          <>
                            Set on Leave
                          </>
                        ) : doc.status === "On Leave" ? (
                          <>
                            <UserX className="h-3.5 w-3.5" /> Suspend
                          </>
                        ) :
                          (
                            <>
                              <UserCheck className="h-3.5 w-3.5" /> Activate
                            </>
                          )}
                      </button>

                    </td>
                    <td>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation(),
                            handleDelete(e, doc.id)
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

export default AdminDoctors
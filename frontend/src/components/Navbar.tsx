import { Link, useNavigate } from "react-router-dom"

import { Stethoscope, UserRoundCogIcon, CircleUserRound, LockKeyhole, Pencil } from "lucide-react"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { Button } from "./ui/button";
import { logout } from "@/slices/auth.slice";

const Navbar = () => {

  const [showProfile, setShowProfile] = useState(false);

  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()

  const user = useSelector(
    (state: RootState) => state.auth.user
  )
  console.log("User: ", user)

  const handleLogout = () => {
    setShowProfile(false)
    dispatch(logout())
    navigate('/')
  }

  return (
    <nav className="bg-white flex justify-between items-center px-14 py-1 h-20 text-black left-0  w-full fixed top-0 z-50 shadow-md">

      <Link
        to="/"
        className="font-mono text-[28px] text-blue-400 font-bold flex flex-row">
        <Stethoscope width={24} height={50} />
        Hms
      </Link>

      <div className="flex gap-12 items-center">

        <div className="flex gap-5 items-center">

          <Link to="/" className="text-black font-sans text-[18px] hover:text-amber-600 hover:underline transition duration-100 text-base">
            Home
          </Link>

          {(user?.role !== "Doctor") && (
            <Link to="/doctors" className="text-black font-sans text-[18px] hover:text-amber-600 hover:underline transition duration-100 text-base">
              Doctors
            </Link>
          )}

          {(user?.role === "Admin") && (

            <Link to="/admin/patients" className="text-black font-sans text-[18px] hover:text-amber-600 hover:underline transition duration-100 text-base">
              Patients
            </Link>

          )}

          {(user?.role === "Admin") && (

            <Link to="/admin/appointments" className="text-black font-sans text-[18px] hover:text-amber-600 hover:underline transition duration-100 text-base">
              Appointments
            </Link>

          )}

          {(!user && (
            <Link to="/myAppointments" className="text-black font-sans text-[18px] hover:text-amber-600 hover:underline transition duration-100 text-base">
              MyAppointments
            </Link>
          ))}

          {(user?.role === "Patient") && (
            <Link to="/myAppointments" className="text-black font-sans text-[18px] hover:text-amber-600 hover:underline transition duration-100 text-base">
              MyAppointments
            </Link>
          )}


          {(user?.role === "Doctor") && (
            <Link to="/doctor/myAppointments" className="text-black font-sans text-[18px] hover:text-amber-600 hover:underline transition duration-100 text-base">
              MyAppointments
            </Link>
          )}

          {(user?.role === "Doctor") && (

            <Link to="/scheduleTime" className="text-black font-sans text-[18px] hover:text-amber-600 hover:underline transition duration-100 text-base">
              ScheduleTime
            </Link>

          )}



        </div>

        {(!user && (
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="px-5 py-2.5 text-sm font-semibold text-indigo-600 bg-transparent border border-indigo-600 rounded-xl hover:bg-indigo-50 active:bg-indigo-100 transition-all duration-200 tracking-wide shadow-sm shadow-indigo-100/10"
          >
            Login
          </button>
        ))}

        {(user && (
          <button onClick={() => setShowProfile(!showProfile)}>
            <UserRoundCogIcon
              width={55} height={33}
              className="transition duration-300 text-base ease-in-out hover:-translate-y-1 hover:scale-110"
            />
          </button>
        ))}


        {showProfile && (
          <div className="absolute right-0 top-14 w-75 overflow-hidden rounded-xl bg-white text-gray-800 shadow-2xl">

            <div className="bg-[#1F4E79] px-5 py-5 text-white">
              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#1F4E79]">
                  <CircleUserRound size={30} strokeWidth={1.8} />
                </div>

                <div>
                  <p className="font-semibold text-[16px]">
                    {user?.name}
                  </p>


                  <p className="text-[12px] text-blue-100">
                    {user?.role || "Patient"}
                  </p>
                </div>

                {(user?.role === "Patient") && (
                  <div className="ml-24">
                    <button
                      onClick={() => {
                        setShowProfile(false);
                        navigate('/updateProfile')
                      }}
                      className="cursor-pointer">
                      <Pencil />
                    </button>
                  </div>
                )}

                {(user?.role === "Doctor") && (
                  <div className="ml-24">
                    <button
                      onClick={() => {
                        setShowProfile(false);
                        navigate('/doctor/updateProfile')
                      }}
                      className="cursor-pointer">
                      <Pencil />
                    </button>
                  </div>
                )}

              </div>

            </div>

            <div className="px-5 py-4">

              <div className="mb-3">
                <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                  Email
                </p>

                <p className="mt-1 truncate text-sm text-gray-700">
                  {user?.email || "No email available"}
                </p>
              </div>

              <div className="mb-4">
                <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                  Role
                </p>

                <span className="mt-1 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-[#1F4E79]">
                  {user?.role || "Patient"}
                </span>
              </div>

              <div className="mb-3">
                <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                  Mobile
                </p>

                {(user?.role === "Admin" || user?.role === "Doctor") && (
                  <p className="mt-1 truncate text-sm text-gray-700">
                    {user?.mobile}
                  </p>
                )}

                {(user?.role === "Patient") && (
                  <p className="mt-1 truncate text-sm text-gray-700">
                    {user?.phoneNumber}
                  </p>
                )}

              </div>

              {(user?.role === "Doctor") && (

                <div className="flex gap-8">
                  <div className="mb-4">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                      Department
                    </p>

                    <span className="mt-1 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-[#1F4E79]">
                      {user?.specialization || "Doctor"}
                    </span>
                  </div>

                  <div className="mb-4">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                      Experiance
                    </p>

                    <p className="mt-1 truncate text-sm text-gray-700">
                      {user?.experiance}
                    </p>
                  </div>
                </div>


              )}

              {(user?.role === "Patient") && (
                <div className="mb-3">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                    address
                  </p>

                  <p className="mt-1 truncate text-sm text-gray-700">
                    {user?.area}, <br /> {user?.district}, {user?.state}
                  </p>
                </div>
              )}

              <div className="mb-3 border-t border-gray-100" />

              <Button
                onClick={() => {
                  setShowProfile(false);
                  navigate("/change-password");
                }}
                className="flex w-full items-center justify-center gap-2 bg-[#1F4E79] py-2.5 text-sm hover:bg-[#163A5C]"
              >
                <LockKeyhole size={16} />
                Change Password
              </Button>

              <Button
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 bg-[#1F4E79] mt-2 py-2.5 text-sm hover:bg-[#163A5C]"
              >
                Log Out
              </Button>

            </div>
          </div>
        )}

      </div>

    </nav>
  )
}

export default Navbar
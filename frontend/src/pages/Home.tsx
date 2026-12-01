import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { RootState } from "@/store/store"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"

const Home = () => {

    const navigate = useNavigate()

    const user = useSelector(
        (state: RootState) => state.auth.user
    )

    return (
        <div className="bg-slate-50 pt-27 px-7 pb-10 flex justify-center w-full min-h-screen">
            <Card className="w-290 h-82 mt-3 text-center bg-blue-400">

                <h1 className="text-white text-7xl mt-16 font-stretch-75%">
                    Welcome to the HMS App
                </h1>

                <p className="text-gray-50 text-lg font-stretch-50% px-10 py-1">
                    Manage your health effortlessly. Schedule appointments, consult with doctors online, view test results, and track your medical history all in one secure place
                </p>

                <div className="mb-3">

                    {(user?.role !== "Admin") && (
                        <Button
                            className="bg-white text-blue-400 font-bold"
                            onClick={() => navigate('/doctors')}
                        >
                            Explore More
                        </Button>

                    )}

                    {(user?.role === "Admin") && (
                        <Button
                            className="bg-white text-blue-400 font-bold"
                            onClick={() => navigate('/admin/doctors')}
                        >
                            Explore More
                        </Button>

                    )}

                </div>

            </Card>
        </div>
    )
}

export default Home
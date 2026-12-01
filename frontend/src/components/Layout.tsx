import Navbar from "./Navbar"
import { Outlet } from "react-router-dom"

const Layout = () => {
    return (
        <>

            <Navbar />

            <main className="flex">
                <Outlet />
            </main>

        </>
    )
}

export default Layout
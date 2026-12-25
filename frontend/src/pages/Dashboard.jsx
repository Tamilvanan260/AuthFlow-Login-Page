import { useState } from "react"
import { useNavigate } from "react-router-dom"
import img from "../assets/side-image.jpg"
import logo from "../assets/logo.png"
import {
    Check,
    User,
    Settings,
    CircleHelp,
    LogOut,
    Home,
    ChevronDown,
    Menu,
    X
} from "lucide-react";


function Dashboard() {
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)

    return (
        <div className="flex flex-col md:flex-row min-h-screen">
            <section className="bg-cover bg-center bg-no-repeat p-5 md:p-8 text-white w-full md:w-[280px] shrink-0 md:min-h-screen"
                style={{ backgroundImage: `url(${img})` }}>

                <div className="flex items-center justify-between">
                    <h1 className="flex items-center text-2xl font-semibold">
                        <img src={logo} alt="logo" className="w-10 h-auto mr-2" />
                        <span className="text-red-600">Auth</span>Flow
                    </h1>
                    <button
                        type="button"
                        className="md:hidden p-1 rounded-md hover:bg-white/10"
                        onClick={() => setOpen(!open)}
                        aria-label="Toggle menu"
                    >
                        {open ? <X size={26} /> : <Menu size={26} />}
                    </button>
                </div>

                <div className={`${open ? "block" : "hidden"} md:block space-y-6 mt-10 md:mt-16`}>
                    <p className="text-lg md:text-xl font-medium flex gap-4 items-center cursor-pointer"><Home size={22} strokeWidth={2.5} />Dashboard</p>
                    <p className="text-lg md:text-xl font-medium flex gap-4 items-center cursor-pointer"><User size={22} strokeWidth={2.5} />Profile</p>
                    <p className="text-lg md:text-xl font-medium flex gap-4 items-center cursor-pointer"><Settings size={22} strokeWidth={2.5} />Settings</p>
                    <p className="text-lg md:text-xl font-medium flex gap-4 items-center cursor-pointer"><CircleHelp size={22} strokeWidth={2.5} />Help</p>
                    <p className="border-t border-gray-300/60"></p>
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="text-lg md:text-xl font-medium flex gap-4 items-center cursor-pointer w-full text-left"
                    >
                        <LogOut size={22} strokeWidth={2.5} className="text-red-300" />Logout
                    </button>
                </div>

            </section>

            <main className="flex-1 bg-white">
                <div className="flex items-center justify-end gap-3 m-4 md:m-5">
                    <p className="bg-[#8c0000] flex text-white rounded-full w-9 h-9 md:w-10 md:h-10 items-center justify-center font-semibold">J</p>
                    <p className="font-bold flex items-center justify-center gap-1">John<ChevronDown strokeWidth={2.5} size={20} /></p>
                </div>


                <div className="bg-red-50 mt-6 md:mt-10 mx-4 md:mx-12 px-6 md:px-16 py-8 md:py-10 flex flex-col items-center text-center rounded-xl border border-gray-300">


                    <div className="bg-red-100 rounded-full p-4 md:p-5 inline-flex items-center justify-center m-3 md:m-5">
                        <div className="bg-red-200 rounded-full p-3 md:p-4 flex items-center justify-center">
                            <div className="bg-[#8c0000] rounded-full p-2.5 md:p-3 flex items-center justify-center">
                                <Check size={32} strokeWidth={4} className="text-white" />
                            </div>
                        </div>
                    </div>

                    <h1 className="text-2xl md:text-4xl font-bold mt-6 md:mt-8">Welcome Back!</h1>
                    <p className="text-base md:text-2xl mt-2 text-gray-700">You have successfully logged in to AuthFlow.</p>
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="text-base md:text-xl font-medium flex gap-3 justify-center items-center w-fit bg-[#8c0000] hover:bg-[#6e0000] text-white mt-8 md:mt-10 rounded-md px-6 md:px-8 py-2.5 md:py-3"
                    >
                        <LogOut size={22} strokeWidth={2.5} />Logout
                    </button>


                </div>
            </main>


        </div>

    )


}

export default Dashboard;
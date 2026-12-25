import img from "../assets/side-image.jpg"
import corner from "../assets/image.png"
import f from "../assets/f.png"
import g from "../assets/g.png"
import { Eye, EyeOff } from "lucide-react"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

function Login() {

    const navigate = useNavigate()
    const [useremail, setEmail] = useState("")
    const [pass, setPass] = useState("")
    const [error, seterror] = useState("")
    const [emailError, setEmailError] = useState("")
    const [passError, setPassError] = useState("")
    const [success, setSuccess] = useState("")
    const [showPass, setShowPass] = useState(false)
    // const [remember, setRemember] = useState(false)


    // useEffect(function () {
    //     const savedEmail = localStorage.getItem("rememberedEmail")
    //     if (savedEmail) {
    //         setEmail(savedEmail)
    //         setRemember(true)
    //     }
    // }, [])


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    function handleEmail(evt) {
        setEmail(evt.target.value)
        seterror("")
        setEmailError("")
        setSuccess("")
    }

    function handlePass(evt) {
        setPass(evt.target.value)
        seterror("")
        setPassError("")
        setSuccess("")
    }

    function Check() {
        if (!useremail.trim() && !pass) {
            seterror("Please fill All The Fields")
            return
        }

        let hasError = false
        // 1) Email check FIRST
        if (!useremail.trim()) {
            setEmailError("Email is required")
            hasError = true
        } else if (!emailRegex.test(useremail.trim())) {
            setEmailError("Enter a valid email address")
            hasError = true
        }


        // 2) Password check SECOND
        if (!pass) {
            setPassError("Password is required")
            hasError = true
        } else if (pass.length < 6) {
            setPassError("Password must be at least 6 characters long")
            hasError = true
        }

        if (hasError) return



        var logindetails = axios.post("http://localhost:5002/login", { "useremail": useremail.trim(), "password": pass })

        logindetails
            .then(function (res) {
                console.log("Response:", res.data)
                if (res.data === true) {
                    // if (remember) {
                    //     localStorage.setItem("rememberedEmail", useremail.trim())
                    // } else {
                    //     localStorage.removeItem("rememberedEmail")
                    // }
                    setSuccess("Login successful! Redirecting...")
                    setTimeout(() => {
                        navigate("/dashboard")
                    }, 1000);

                } else {
                    seterror("Invalid email or password")
                }
            })
            .catch(function (err) {
                seterror("Server error. Please try again.")
            })
    }

    return (
        <main className="flex items-center justify-center p-4 md:p-10 bg-gray-100 min-h-screen" >
            <div className="grid-cols-1 grid md:grid-cols-2  w-full bg-white rounded-2xl overflow-hidden shadow-lg md:max-w-4xl md:h-[600px] ">
                <section className="bg-cover p-10 flex flex-col justify-between text-white min-h-[400px] md:min-h-0"
                    style={{ backgroundImage: `url(${img})` }}>
                    <div className="relative inline-block">
                        <h2 className="font-semibold">AuthFlow</h2>
                        <img className="absolute -top-0.5 left-[74px] w-4 h-4 shadow-red-600 " src={corner} alt="corner" />
                    </div>
                    <div>
                        <h2 className="font-semibold text-2xl mb-3">Send more. Reach more.<br /> Grow more.</h2>
                        <p className="text-xs">Powerful email marketing software to engage, automate and grow your audience.</p>
                        <span className="text-5xl text-red-400">.<span className="text-red-700">..</span></span>
                    </div>
                </section>

                <section className="flex flex-col justify-center m-10">

                    <h1 className="text-2xl font-bold text-[#2c0101]">Welcome Back!</h1>
                    <p className="text-xs mt-1 text-gray-500">Sign into your account</p>

                    {/* input values */}

                    <div className="flex flex-col">
                        {/* email */}
                        <span className="font-semibold text-sm mt-5 mb-2">Your Email</span>
                        <input
                            className={`border outline-none px-3 py-2 rounded-md text-sm ${error || emailError ? "border-red-500" : "border-gray-300"}`}
                            type="text"
                            name="useremail"
                            placeholder="youremail@gmail.com"
                            onChange={handleEmail}
                            value={useremail} />

                        {emailError && <p className="text-xs text-red-600 mt-3">{emailError}</p>}

                        {/* password */}
                        <span className="font-semibold text-sm mt-5 mb-2">Password</span>

                        <div className="relative">
                            <input className={`w-full border outline-none px-3 py-2 rounded-md  text-sm ${error || passError ? "border-red-500" : "border-gray-300"}`}
                                type={showPass ? "text" : "password"}
                                name="password"
                                placeholder="Enter your password"
                                onChange={handlePass} />

                            <button
                                type="button"
                                onClick={() => setShowPass(!showPass)}
                                className="absolute right-2 top-3  text-gray-500">
                                    {showPass ? <EyeOff size={17}/> : <Eye size={17}/>}
                                </button>
                        </div>
                        {passError && <p className="text-xs text-red-600 mt-3">{passError}</p>}

                    </div>

                    <div className="flex justify-between mt-3 ">
                        {/* Check Box-- checked={remember} and onChange={(evt) => setRemember(evt.target.checked)}*/}
                        <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                            <input
                                type="checkbox"
                                className="accent-[#8c0000]"
                            />
                            Remember Me
                        </label>
                        <button className="text-xs text-blue-900 font-medium">Forgot Password?</button>
                    </div>

                    <div className="flex flex-col items-center">

                        {/* Error msg overall and Successful msg*/}

                        {success && <p className="mt-3 text-green-600 text-xs">{success}</p>}

                        {error && <p className="text-xs text-red-600 mt-3">{error}</p>}

                        <button className="mt-6 py-2 rounded-md bg-[#8c0000] text-white w-full"
                            onClick={Check}
                            type="submit">Login
                        </button>

                        <div className="flex items-center gap-3 w-full mt-6">
                            <div className="h-px flex-1 bg-gray-300 "></div>
                            <span className="text-xs text-gray-500">Or continue with</span>
                            <div className="h-px flex-1 bg-gray-300 "></div>
                        </div>
                    </div>


                    <div className="flex gap-1 mt-6 ">
                        <button className="flex-1 border text-[10px] md:text-[12px] gap-2 rounded-md border-gray-300  px-2 py-1  flex items-center justify-center whitespace-nowrap">
                            <img className="w-5 h-6 object-cover" src={g} alt="g" />Continue with Google</button>
                        <button className="flex-1 border text-[10px] md:text-[12px] rounded-md border-gray-300  gap-1 px-3 py-1  flex items-center justify-center   whitespace-nowrap">
                            <img className="w-7 h-6 ml-1 object-cover" src={f} alt="g" />Continue with Facebook</button>
                    </div>
                    <div className="flex justify-center">
                        <span className="text-xs mt-10 text-gray-500">Don't have an account? <span className="text-blue-900 ">Register</span></span>
                    </div>






                </section>
            </div>

        </main>
    )

}

export default Login;
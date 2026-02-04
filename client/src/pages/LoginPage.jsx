import React, { useContext, useState } from 'react'
import assets from '../assets/assets'
import { AuthContext } from '../../context/AuthContext'

const LoginPage = () => {
    const [currState, setCurrstate] = useState("Login")
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [bio, setBio] = useState("")
    const [isDataSubmitted, setisDataSubmitted] = useState(false);

    const { login } = useContext(AuthContext)

    const onSubmitHandler = (event) => {
        event.preventDefault();
        if (currState === 'Sign Up' && !isDataSubmitted) {
            setisDataSubmitted(true)
            return;
        }

        login(currState === 'Sign Up' ? 'signup' : 'login', { fullName, email, password, bio })
    }


    return (
        <div className='min-h-screen bg-[#121212] flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col'>

            {/* ------left---- */}
            <img src={assets.logo} alt="logo" className='w-[min(50vw,550px)]' />

            {/* ---right--- */}
            <form onSubmit={onSubmitHandler} className='bg-[#1e1e1e] text-white border border-gray-800 p-6 flex flex-col gap-6 rounded-lg shadow-xl'>
                <h2 className='font-medium text-2xl flex justify-between items-center'>
                    {currState}
                    {isDataSubmitted && <img onClick={() => (setisDataSubmitted(false))} src={assets.arrow_icon} alt="" className='w-5 cursor-pointer' />}
                </h2>

                {currState === "Sign Up" && !isDataSubmitted && (
                    <input onChange={(e) => setFullName(e.target.value)} value={fullName}
                        type="text" placeholder='Full Name' required className='p-2 bg-[#2d2d2d] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' />
                )}

                {!isDataSubmitted && (
                    <>
                        <input onChange={(e) => setEmail(e.target.value)} value={email}
                            type="email" placeholder='Email Address' required className='p-2 bg-[#2d2d2d] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' />
                        <input onChange={(e) => setPassword(e.target.value)} value={password}
                            type="password" placeholder='Enter Password' required className='p-2 bg-[#2d2d2d] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' />
                    </>
                )}

                {
                    currState === 'Sign Up' && isDataSubmitted && (
                        <textarea onChange={(e) => setBio(e.target.value)} value={bio}
                            rows={4} className='p-2 bg-[#2d2d2d] border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' placeholder='provide a shot bio...' required></textarea>
                    )
                }

                <button type='submit' className='py-3 bg-linear-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer'>
                    {currState === "Sign Up" ? "Create Account" : "Login Now"}
                </button>

                <div className='flex items-center gap-2 text-sm text-gray-500'>
                    <input type="checkbox" />
                    <p>Agree to the terms of use & privacy policy.</p>
                </div>

                <div className='flex flex-col gap-2'>
                    {currState === 'Sign Up' ? (
                        <p className='text-sm text-gray-600'>Already have an account? <span onClick={() => { setCurrstate("Login"); setisDataSubmitted(false) }}
                            className='font-medium text-violet-500 cursor-pointer'>Login here</span></p>
                    ) : (
                        <p className='text-sm text-gray-600'>Create an account <span onClick={() => { setCurrstate("Sign Up") }}
                            className='font-medium text-violet-500 cursor-pointer'>Click here</span></p>
                    )}

                </div>

            </form>
        </div>
    )
}

export default LoginPage

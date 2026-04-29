import React from 'react'
import { FaApple } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";
import bgm from "../assets/bgm.jpeg"


const Signup = () => {
  return (
<>
<div className="relative w-full h-screen bg-gradient-to-r from-black to-cyan-500">


 
  <div className="absolute inset-0 flex justify-center items-center px-9  ">
    <div className="bg-black/50 backdrop-blur-md p-6 sm:p-10 rounded-xl w-full max-w-md">
      
      <div className="grid gap-4">
        <p className="text-white text-3xl sm:text-4xl text-center">techgear</p>

        <input type="text" placeholder="Enter your name" className="border border-white text-white px-3 h-10 w-full rounded" required />
        <input type="email" placeholder="Enter your email" className="border border-white text-white px-3 h-10 w-full rounded" />
        <input type="text" placeholder="Enter your address" className="border border-white text-white px-3 h-10 w-full rounded" />
        <input type="phone" placeholder="Enter your phone number" className="border border-white text-white px-3 h-10 w-full rounded" />
        <input type="password" placeholder="Enter your password" className="border border-white text-white px-3 h-10 w-full rounded" />

        <div className="flex items-center gap-2 text-white">
          <input type="checkbox" />
          <label>I accept the terms and conditions</label>
        </div>

        <button className="w-full h-10 bg-blue-700 text-white rounded hover:bg-blue-600 transition">
          Join us
        </button>

        <div className="border-t border-white my-4"></div>

        <button className="flex items-center justify-center gap-2 w-full h-10 bg-cyan-500 text-white rounded hover:bg-cyan-400 transition">
          <FaGoogle className="text-lg" /> Sign up with Google
        </button>

        <button className="flex items-center justify-center gap-2 w-full h-10 bg-cyan-500 text-white rounded hover:bg-cyan-400 transition">
          <FaApple className="text-lg" /> Sign up with Apple
        </button>

      </div>
    </div>
  </div>
</div>

      </>
  )
}

export default Signup
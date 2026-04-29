import React from "react";
import bg from "../assets/bg.jpeg";
import { Link } from 'react-router-dom'


const Login = () => {
  return (
    <>
      <div className="relative w-full h-screen bg-gradient-to-r from-black to-cyan-500 h-40 w-40">
       

        
        <div className="absolute inset-0 flex justify-center items-center px-4">
          <div className="backdrop-blur-lg bg-white/10 p-6 md:p-10 rounded-xl w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-[500px]">

            <div className="grid gap-6 text-center">
              <p className="text-white text-3xl sm:text-4xl md:text-5xl">
                Login
              </p>

              
              <input
                type="text"
                placeholder="Username"
                className="text-white h-[40px] w-full border border-white/40 bg-transparent px-3 rounded"
              />

              
              <input
                type="password"
                placeholder="Password"
                className="text-white h-[40px] w-full border border-white/40 bg-transparent px-3 rounded"
              />

              
              <div className="flex items-center gap-3 text-white text-sm sm:text-base">
                <input type="checkbox" />
                <label>Remember me</label>
                <p className="ml-auto cursor-pointer hover:underline text-blue-300">
                  Forgot password?
                </p>
              </div>

             
              <button className="rounded bg-blue-700 text-white h-[40px] w-full">
                Join us
              </button>

              <p className="text-white text-sm sm:text-base">
                Don't have an account?
               <span className="underline text-cyan-500 ml-1">
                 <Link to="/signup">Register</Link> 
                </span>
              </p>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Login;

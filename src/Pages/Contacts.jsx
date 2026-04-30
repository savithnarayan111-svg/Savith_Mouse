import React from "react";
import { FiPhoneIncoming } from "react-icons/fi";
import { RiMailLine } from "react-icons/ri";
import { CiTwitter } from "react-icons/ci";
import { FaGithub, FaInstagram } from "react-icons/fa";

const Contacts = () => {
  return (
    <div className="px-5 md:px-16 lg:px-24 py-16 bg-black">

      {/* Heading */}
      <p className="text-xl md:text-2xl text-white font-bold text-center">
        Some ways for you to contact us
      </p>

      <p className="text-cyan-500 text-center mt-2 mb-10 cursor-pointer">
        view more
      </p>

      {/* Main Section */}
      <div className="flex flex-col lg:flex-row gap-12">

        {/* Left Side */}
        <div className="flex-1">
          <h1 className="text-white text-3xl md:text-4xl font-bold pb-6">
            techgear
          </h1>

          <p className="text-white py-2">Direct Channels</p>

          <div className="flex items-center gap-4 py-2">
            <FiPhoneIncoming className="text-blue-500 text-xl" />
            <p className="text-white">9207018425</p>
          </div>

          <div className="flex items-center gap-4 py-2">
            <RiMailLine className="text-blue-500 text-xl" />
            <p className="text-white">Gtec@gmail.com</p>
          </div>

          <p className="text-white py-4">Social Media</p>

          <div className="flex gap-6 text-2xl">
            <FaInstagram className="text-blue-500 hover:text-pink-500 cursor-pointer" />
            <CiTwitter className="text-blue-500 hover:text-cyan-400 cursor-pointer" />
            <FaGithub className="text-blue-500 hover:text-gray-400 cursor-pointer" />
          </div>
        </div>

        {/* Right Side Form */}
        <div className="flex-1">
          <form className="grid gap-4">

            <p className="text-white text-lg">
              Feel free to send us your message
            </p>

            {/* Name + Email */}
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="p-3 bg-slate-700 text-white rounded w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
                required
              />

              <input
                type="email"
                placeholder="Your Email"
                className="p-3 bg-slate-700 text-white rounded w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
                required
              />
            </div>

            {/* Subject */}
            <input
              type="text"
              placeholder="Subject"
              className="p-3 bg-slate-700 text-white rounded w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
              required
            />

            {/* Message */}
            <textarea
              placeholder="Message"
              className="p-3 bg-slate-700 text-white rounded w-full h-[180px] focus:outline-none focus:ring-2 focus:ring-cyan-400"
              required
            />

            {/* Button */}
            <button
              type="submit"
              className="bg-blue-600 hover:bg-cyan-500 transition text-white py-3 rounded w-full md:w-[50%]"
            >
              SUBMIT
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Contacts;
import React from 'react'
import { models } from "../utils/Mouse.js"

const Models = () => {
  return (
    <div className="bg-black px-5 md:px-16 py-16">

      {/* Heading (optional but better UI) */}
      <p className="text-white text-center text-lg md:text-2xl font-bold mb-10">
        Our Featured Models
      </p>

      {/* Models List */}
      <div className="space-y-12">

        {models.map((model, index) => (
          <div 
            key={index} 
            className="flex flex-col md:flex-row items-center gap-8"
          >

            {/* Image */}
            <img 
              src={model.img} 
              alt={model.title}
              className="w-[150px] md:w-[250px] object-contain"
            />

            {/* Content */}
            <div className="text-center md:text-left w-full">
              <h2 className="text-white text-lg md:text-2xl font-bold mb-3">
                {model.title}
              </h2>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                {model.desc}
              </p>
            </div>

          </div>
        ))}

      </div>

      {/* Button */}
      <div className="flex justify-center">
        <button className="px-8 py-2 border border-cyan-500 text-white rounded-lg hover:bg-cyan-500 transition">
          BUY NOW
        </button>
      </div>

    </div>
  )
}

export default Models
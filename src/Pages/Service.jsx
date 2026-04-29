import React from 'react'
import {services} from "../utils/Mouse"

const Service = () => {
  return (
    <div className="bg-black px-5 md:px-16 py-16">

      {/* Heading */}
      <p className='text-white font-bold text-center text-lg md:text-2xl'>
        Our Services
      </p>

      <p className='text-cyan-600 font-bold text-center my-4 cursor-pointer'>
        View more
      </p>

      {/* Services Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mt-10'>

        {services.map((service, index) => (
          
          <div 
            key={index} 
            className='flex flex-col sm:flex-row bg-gray-800 rounded-lg p-5 gap-5 items-center hover:scale-[1.02] transition'
          >

            {/* Image */}
            <img 
              src={service.img} 
              alt={service.title}
              className="w-[150px] sm:w-[200px] object-contain"
            />

            {/* Content */}
            <div className='text-center sm:text-left'>
              <h1 className='text-lg md:text-xl text-white font-bold mb-2'>
                {service.title}
              </h1>

              <p className='text-gray-300 text-sm md:text-base leading-relaxed'>
                {service.desc}
              </p>
            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Service
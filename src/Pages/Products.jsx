import React from 'react'
import gaming from "../assets/gaming.png"
import graph from "../assets/graph.png"
import offfice from "../assets/offfice.png"

const Products = () => {
  return (
    <div className='bg-black px-5 md:px-16 py-16'>

      {/* Heading */}
      <div className='text-center mb-12'>
        <h2 className='text-white font-bold text-lg md:text-2xl'>
          Which type of gear are you looking for?
        </h2>

        <p className='text-cyan-500 mt-3 cursor-pointer'>
          view more
        </p>
      </div>

      {/* Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>

        {/* Card 1 */}
        <div className="bg-gray-800 rounded-lg p-6 flex flex-col items-center">
          <img 
            src={gaming} 
            alt="gaming"
            className="h-[150px] object-contain mb-4 hover:-translate-y-3 transition"
          />
          <p className='text-white'>Gaming</p>
        </div>

        {/* Card 2 */}
        <div className="bg-gray-800 rounded-lg p-6 flex flex-col items-center">
          <img 
            src={graph} 
            alt="design"
            className="h-[150px] object-contain mb-4 hover:-translate-y-3 transition"
          />
          <p className='text-white'>Graphic Design</p>
        </div>

        {/* Card 3 */}
        <div className="bg-gray-800 rounded-lg p-6 flex flex-col items-center">
          <img 
            src={offfice} 
            alt="office"
            className="h-[150px] object-contain mb-4 hover:-translate-y-3 transition"
          />
          <p className='text-white'>Office & Others</p>
        </div>

      </div>

    </div>
  )
}

export default Products
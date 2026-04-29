import React from 'react'
import electro from "../assets/electro.png"
import tech from "../assets/tech.png"
import game from "../assets/game.png"
import space from "../assets/space.png"

const Members = () => {
  return (
    <div className='bg-black px-5 md:px-16 py-30'>
      {/* Heading */}
      <p className='text-white font-bold text-center text-lg md:text-2xl'>
        We proudly introduce our powerful members
      </p>

      <p className='text-cyan-600 font-bold text-center py-3 cursor-pointer'>
        View more
      </p>

      {/* Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10'>

        {/* Card 1 */}
        <div className='bg-gray-800 rounded p-4 flex flex-col items-center transform transition duration-300 hover:-translate-y-3'>
          <img src={electro} alt="electro" className='h-[120px] object-contain' />
          <p className='text-white mt-3 text-center'>Electropos Softwares</p>
        </div>

        {/* Card 2 */}
        <div className='bg-gray-800 rounded p-4 flex flex-col items-center transform transition duration-300 hover:-translate-y-3'>
          <img src={tech} alt="tech" className='h-[120px] object-contain' />
          <p className='text-white mt-3 text-center'>Teva Tech Lab</p>
        </div>

        {/* Card 3 */}
        <div className='bg-gray-800 rounded p-4 flex flex-col items-center transform transition duration-300 hover:-translate-y-3'>
          <img src={game} alt="game" className='h-[120px] object-contain' />
          <p className='text-white mt-3 text-center'>Predator Gaming</p>
        </div>

        {/* Card 4 */}
        <div className='bg-gray-800 rounded p-4 flex flex-col items-center transform transition duration-300 hover:-translate-y-3'>
          <img src={space} alt="space" className='h-[120px] object-contain' />
          <p className='text-white mt-3 text-center'>SpacePlay</p>
        </div>

      </div>

    </div>
  )
}

export default Members
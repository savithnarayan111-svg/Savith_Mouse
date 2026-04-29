import React from 'react'

const Footer = () => {
  return (
    <div className='bg-gray-800 px-5 md:px-16 py-10'>

      {/* Sections */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>

        {/* Products */}
        <div>
          <ul className='text-white space-y-2'>
            <li className='text-lg font-bold'>PRODUCTS</li>
            <li>Gaming</li>
            <li>Graphic Design</li>
            <li>Marketing</li>
            <li>Branding</li>
            <li>Identity</li>
          </ul>
        </div>

        {/* Showrooms */}
        <div>
          <ul className='text-white space-y-2'>
            <li className='text-lg font-bold'>SHOWROOMS</li>
            <li>Showroom Washington, DC</li>
            <li>Showroom New York City</li>
            <li>Showroom Chicago</li>
            <li>Showroom Houston</li>
          </ul>
        </div>

        {/* Members */}
        <div>
          <ul className='text-white space-y-2'>
            <li className='text-lg font-bold'>FAMILY MEMBERS</li>
            <li>Electrons Software</li>
            <li>Tecs Tech Lab</li>
            <li>TC Predator Gaming</li>
            <li>Spaceplay</li>
          </ul>
        </div>

        {/* FAQ */}
        <div>
          <ul className='text-white space-y-2'>
            <li className='text-lg font-bold'>FAQ</li>
            <li>Terms of Use</li>
            <li>Privacy Policy</li>
            <li>Help</li>
            <li>Support</li>
          </ul>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-500 mt-10 pt-5">
        <p className='text-white text-center text-sm md:text-base'>
          © 2026 TechGear. Designed and developed by TechGear Team.
        </p>
      </div>

    </div>
  )
}

export default Footer
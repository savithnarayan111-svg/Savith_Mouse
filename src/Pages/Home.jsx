import React from 'react'
import img from "../assets/mousepic.png"
import Products from './Products'
import Contacts from "../Pages/Contacts"
import Members from './Members'
import Service from './Service'
import Models from './Models'

const Home = () => {
  return (
    <>
      {/* Hero Section */}
<div className='bg-black min-h-screen flex flex-col lg:flex-row items-center justify-around px-5 md:px-10 lg:px-16 pt-24 gap-8'>

  {/* LEFT CONTENT */}
  <div className='max-w-xl lg:text-left'>
    <h1 className='text-white text-3xl md:text-5xl font-bold leading-tight'>
      G502 HERO WIRELESS
    </h1>

    <p className='text-gray-400 text-base md:text-xl py-4'>
      Logitech's High Performance Wireless Gaming Mouse
    </p>

    <p className='text-white text-sm md:text-base'>
      The Razer Ouroboros is outfitted with the most advanced & configurable sensor yet, the all-new 8200dpi 4G laser sensor.
    </p>

    <p className='text-cyan-500 py-4 text-xl md:text-2xl lg:text-3xl'>
      USD 99.99
    </p>

    <div className='flex flex-col sm:flex-row gap-4 justify-center lg:justify-start'>
      <button className='text-white text-sm border border-white px-6 py-2 hover:bg-cyan-500 hover:border-0 rounded transition'>
        ADD TO CART
      </button>

      <button className='text-white text-sm border border-white px-6 py-2 hover:bg-cyan-500 hover:border-0 rounded transition'>
        MORE DETAILS
      </button>
    </div>
  </div>

  {/* IMAGE */}
  <div className="relative flex justify-center items-center">

    {/* BACK TEXT */}
    <div className="hidden sm:block absolute 
                    top-1/2 left-[47%] 
                    -translate-y-1/2
                    -rotate-90
                    text-cyan-500 
                    text-[100px] md:text-[150px] lg:text-[200px] 
                    font-semibold z-0 whitespace-nowrap">
      G502
    </div>

{/* <div className="hidden sm:block absolute 
                top-1/2 left-1/2
                -translate-x-1/2 -translate-y-1/2
                -rotate-90
                text-cyan-500 
                text-[100px] md:text-[150px] lg:text-[200px] 
                font-semibold z-0 whitespace-nowrap opacity-20">
  G502
</div> */}
    {/* IMAGE */}
    <img 
      src={img} 
      className="w-[220px] sm:w-[280px] md:w-[350px] lg:w-[450px] relative z-10" 
      alt="mouse" 
    />

  </div>
</div>

      {/* Sections */}
      <section id='products'><Products/></section>
      <section id='models'><Models/></section>
      <section id='services'><Service/></section>
      <section id='members'><Members/></section>
      <section id='contacts'><Contacts/></section>
    </>
  )
}

export default Home

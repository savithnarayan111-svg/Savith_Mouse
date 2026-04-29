import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  return (
    <nav className='flex justify-between items-center px-5 md:px-16 py-5 bg-black'>

      {/* Logo */}
      <div className='text-blue-400 font-bold text-xl md:text-2xl'>
        techgear
      </div>

      {/* Desktop Menu */}
      <ul className='hidden md:flex gap-10 text-white items-center'>
        <li><a href="#products" className="hover:border-b border-cyan-400">Products</a></li>
        <li><a href="#models" className="hover:border-b border-cyan-400">models</a></li>
        <li><a href="#services" className="hover:border-b border-cyan-400">Services</a></li>
        <li><a href="#members" className="hover:border-b border-cyan-400">Members</a></li>
        <li><a href="#contacts" className="hover:border-b border-cyan-400">Contacts</a></li>

        <button
          className='border border-white px-5 py-1 rounded hover:text-cyan-400 hover:border-cyan-400'
          onClick={() => navigate("/signup")}
        >
          SIGN IN
        </button>
      </ul>

      {/* Mobile Icon */}
      <div className='md:hidden text-white'>
        {open ? (
          <X size={28} onClick={() => setOpen(false)} />
        ) : (
          <Menu size={28} onClick={() => setOpen(true)} />
        )}
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className='absolute top-16 left-0 w-full bg-black flex flex-col items-center gap-6 py-6 text-white md:hidden'>

          <a href="#products" onClick={() => setOpen(false)}>Products</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#services" onClick={() => setOpen(false)}>Services</a>
          <a href="#members" onClick={() => setOpen(false)}>Members</a>
          <a href="#contacts" onClick={() => setOpen(false)}>Contacts</a>

          <button
            onClick={() => {
              navigate("/signup")
              setOpen(false)
            }}
            className='border border-white px-6 py-2 rounded'
          >
            SIGN IN
          </button>

        </div>
      )}
    </nav>
  )
}

export default Navbar
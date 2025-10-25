import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'

const Navbar = () => {
  const [showMobileMenu, setshowMobileMenu] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = showMobileMenu ? 'hidden' : 'auto'
    return () => (document.body.style.overflow = 'auto')
  }, [showMobileMenu])

  // Detect scroll to change navbar bg
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      className={`fixed top-0 left-0 w-full z-10 transition-all duration-500 ${
        isScrolled ? 'bg-black/90 backdrop-blur-sm shadow-md' : 'bg-transparent'
      }`}
    >
      <div className='Container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32'>
        
        {/* Logo */}
        <img src={assets.logo} alt="Logo" className="w-28" />

        {/* Desktop Menu */}
        <ul className='hidden md:flex gap-8 text-white font-medium'>
          {['Home', 'About', 'Projects', 'Testimonials'].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className='relative cursor-pointer transition-all duration-300 
                         hover:text-gray-300 
                         after:absolute after:bottom-[-4px] after:left-0 
                         after:w-0 after:h-[2px] after:bg-white 
                         after:transition-all after:duration-500 
                         hover:after:w-full'
            >
              {item}
            </a>
          ))}
        </ul>

        {/* Signup Button */}
        <button className='hidden md:block bg-white text-black px-8 py-2 
                           rounded-full font-semibold shadow-sm 
                           transition-all duration-300 hover:bg-gray-100 
                           hover:scale-105'>
          Signup
        </button>

        {/* Mobile Menu Icon */}
        <img
          onClick={() => setshowMobileMenu(true)}
          src={assets.menu_icon}
          className="absolute top-4 right-4 md:hidden w-7 cursor-pointer transition-transform duration-300 hover:scale-110"
          alt="menu"
        />

        {/* Mobile Menu */}
        <div
          className={`md:hidden fixed top-0 right-0 h-full bg-white shadow-lg transition-transform duration-500 ease-in-out ${
            showMobileMenu ? 'w-3/4 translate-x-0' : 'w-0 translate-x-100'
          }`}
        >
          <div className='flex justify-end p-6'>
            <img
              onClick={() => setshowMobileMenu(false)}
              src={assets.cross_icon}
              className='w-6 cursor-pointer transition-transform duration-300 hover:rotate-90'
              alt="close"
            />
          </div>

          <ul className='flex flex-col items-center gap-4 mt-10 px-5 text-lg font-medium'>
            {['Home', 'About', 'Projects', 'Testimonials'].map((item) => (
              <a
                key={item}
                onClick={() => setshowMobileMenu(false)}
                href={`#${item}`}
                className='px-4 py-2 rounded-lg inline-block transition-all duration-300 hover:bg-gray-100 hover:scale-105'
              >
                {item}
              </a>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Navbar

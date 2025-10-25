import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden' id='Footer'>
      <div className='container mx-auto flex flex-col md:flex-row justify-between items-start gap-10'>

        {/* Logo & About */}
        <div className='w-full md:w-1/3'>
          <img src={assets.logo_dark} alt="Brand Logo" className='mb-4' />
          <p className='text-gray-300 text-sm leading-relaxed'>
            At <span className='font-semibold'>[Brand Name]</span>, we craft timepieces that blend precision, style, and lasting value—built to mark your moments and define your legacy.
          </p>
        </div>

        {/* Company Links (Centered in layout) */}
        <div className='w-full md:w-1/3 flex flex-col items-center'>
          <h3 className='text-white text-lg font-bold mb-4'>Company</h3>
          <ul className='flex flex-col items-center gap-2 text-gray-400'>
            <a href="#Header" className='hover:text-white transition-colors'>Home</a>
            <a href="#About" className='hover:text-white transition-colors'>About Us</a>
            <a href="#Contact" className='hover:text-white transition-colors'>Contact Us</a>
            <a href="#Header" className='hover:text-white transition-colors'>Privacy Policy</a>
          </ul>
        </div>

        {/* Optional Right Side (Social Media) */}
        <div className='w-full md:w-1/3 flex flex-col items-start md:items-end'>
          <h3 className='text-white text-lg font-bold mb-4'>Follow Us</h3>
          <div className='flex gap-4 text-gray-400'>
            <a href="#" className='hover:text-white transition-colors'>Instagram</a>
            <a href="#" className='hover:text-white transition-colors'>Facebook</a>
            <a href="#" className='hover:text-white transition-colors'>LinkedIn</a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className='border-t border-gray-700 mt-10 pt-4 text-center text-gray-500 text-sm'>
        © {new Date().getFullYear()} [Brand Name]. All Rights Reserved.
      </div>
    </div>
  )
}

export default Footer

import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div className='text-center p-6 py-12 lg:px-32 w-full overflow-hidden 
             transition-all duration-700 ease-out 
             hover:scale-[1.02] hover:shadow-2xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-white'
    id='About'>

        <h1 className='text-2xl sm:text-4xl font-bold mb-2'>About 
            <span className='underline underline-offset-4 decoration-1 under font-light'>Our Brand</span></h1> 
        <p className='text-gray-500 max-w-80 text-center mb-8'>tag line</p>
        <div className='flex flex-col md:flex-row items-center md:items-start md:gap-20'> 
            <img src={assets.brand_img} alt="" className='w-full sm:w-1/2 max-w-lg' />
            <div className='flex flex-col items-center md:items-start mt-10 text-gray-600'>
              <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
                <div>
                  <p className='text-4xl font-medium text-gray-800'>10+</p>
                  <p>Years Of Experience</p>
                </div>

                <div>
                  <p className='text-4xl font-medium text-gray-800'>12+</p>
                  <p>Projects Completed</p>
                </div>

                <div>
                  <p className=' text-4xl font-medium text-gray-800'>20+</p>
                  <p>add something</p>
                </div>

                <div>
                  <p className='text-4xl font-medium text-gray-800'>25+</p>
                  <p>add something</p>
                </div>

              </div>

              <p className='my-10 max-w-lg'>we believe a watch is more than a way to tell time—it’s a statement of style, precision, and character. Each piece we create blends timeless craftsmanship with modern innovation, using premium materials and meticulous detailing. From the boardroom to the outdoors, our watches are built to keep perfect time while elevating every moment.</p>
                 <button className='bg-blue-600 text-white px-8 py-2 rounded'>Learn More</button>
            </div>
 
        </div>
      
    </div>
  )
} 

export default About

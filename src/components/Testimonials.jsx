import React from 'react'
import { assets, testimonialsData } from '../assets/assets'

const Testimonails = () => {
  return (
    <div
      className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden 
             transition-all duration-700 ease-out 
             hover:scale-[1.02] hover:shadow-2xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-white'
      id='Testimonials'
    >
      <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>
        Customer{' '}
        <span className='underline underline-offset-4 decoration-1 under font-light'>
          Testimonials
        </span>
      </h1>
      <p className='text-center text-gray-500 mb-12 max-w-80 mx-auto'>
        True Moments from Those Who Wear Our Time.
      </p>

      <div className='flex flex-wrap justify-center gap-8'>
        {testimonialsData.map((testimonial, index) => (
          <div
            key={index}
            className='max-w-[340px] bg-white border border-gray-200 
                       shadow-md rounded-lg px-8 py-12 text-center 
                       transition-all duration-300 ease-in-out
                       hover:-translate-y-[4px] hover:shadow-lg hover:shadow-blue-200'
          >
            <img
              className='w-20 h-20 rounded-full mx-auto mb-4 border-2 border-transparent transition-all duration-300 hover:border-blue-500'
              src={testimonial.image}
              alt={testimonial.alt}
            />
            <h2 className='text-xl text-gray-700 font-medium'>{testimonial.name}</h2>
            <p className='text-gray-500 mb-4 text-sm'>{testimonial.title}</p>

            <div className='flex justify-center gap-1 text-red-500 mb-4'>
              {Array.from({ length: testimonial.rating }, (_, i) => (
                <img key={i} src={assets.star_icon} alt='star' />
              ))}
            </div>
            <p className='text-gray-600'>{testimonial.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Testimonails

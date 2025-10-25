import React, { useRef, useEffect, useState } from 'react'
import Navbar from './Navbar'

const Header = () => {
  const headingRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          } else {
            setIsVisible(false) // Remove this line if you want animation only once
          }
        })
      },
      { threshold: 0.2 }
    )

    if (headingRef.current) {
      observer.observe(headingRef.current)
    }

    return () => {
      if (headingRef.current) {
        observer.unobserve(headingRef.current)
      }
    }
  }, [])

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-no-repeat bg-cover bg-center"
      style={{
        backgroundImage: "url('/Header_123.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      id='Header'
    >
      <Navbar />

      <div className='container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white'>
        {/* Animated heading */}
        <h2
          ref={headingRef}
          className={`text-5xl sm:text-6xl md:text-[82px] inline-block max-w-3xl font-semibold pt-20 transition-all duration-700 
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          Where Every Second Tells Your Story.
        </h2>

        {/* Buttons */}
        <div className='space-x-6 mt-16'>
          <a
            href="#Projects"
            className='border border-white px-8 py-3 rounded transition-all duration-300 
                       hover:bg-white hover:text-black hover:-translate-y-[2px] hover:shadow-lg inline-block'
          >
            Projects
          </a>
          <a
            href="#Contact"
            className='bg-blue-500 px-8 py-3 rounded transition-all duration-300 
                       hover:bg-blue-600 hover:-translate-y-[2px] hover:shadow-lg inline-block'
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  )
}

export default Header

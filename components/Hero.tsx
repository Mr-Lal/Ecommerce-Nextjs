'use client'
import React, { useState, useRef, useEffect } from 'react'
import Navbar from './Navbar'
import { dmSans, playfair } from '@/app/fonts'
import { FaArrowRightLong } from "react-icons/fa6";
import { IoPlayOutline } from "react-icons/io5";


const Hero = () => {
  const [showVideo, setShowVideo] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const videoElement = videoRef.current
    
    const handleVideoEnd = () => {
      // Video end hone ke baad poster image dikhao
      setShowVideo(false)
    }

    if (videoElement) {
      videoElement.addEventListener('ended', handleVideoEnd)
      
      // Cleanup event listener
      return () => {
        videoElement.removeEventListener('ended', handleVideoEnd)
      }
    }
  }, [])

  return (
    <header className='relative w-full h-screen overflow-hidden'>
      <Navbar/>
      
      {/* Video or Static Banner */}
      {showVideo ? (
        // Video Container
        <div className='absolute inset-0 -z-10'>
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            preload="auto"
            poster="/poster.webp" 
            className="object-cover w-full h-full"
          >
            <source src="/hero_video.webm" type="video/webm" />
            <source src="/hero_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      ) : (
        // Static Banner - After video ends
        <div 
          className="absolute inset-0 bg-center bg-no-repeat bg-cover -z-10"
          style={{ backgroundImage: `url('/poster.webp')` }}
        >
          {/* Gradient overlay */}
        </div>
      )}

      {/* Hero Content - Always visible on top */}
      <div className='w-[40%] md:mt-20 md:ml-10'>
        <p className={`${dmSans.className} uppercase text-[#BB6375]`}>new collections</p>
        <h1 className={`${playfair.className} font-bold text-[4rem] w-100`} >Reveal Your <span className='text-[#BB6375]'>Natural</span>  Glow</h1>
        <p className='mt-5'>Discover skincare that enhances your natural beauty. Gentle ,effective and made for you</p>
        <div className='flex items-center mt-7  gap-4'>
          <button className='flex items-center justify-center text-white gap-2 bg-black p-6 py-2 rounded-full cursor-pointer hover:bg-white transition-all hover:text-black'>Shop Now <FaArrowRightLong className='mt-1 hover:text-black'/> </button>
          <button className='flex items-center justify-center gap-2 hover:text-white transition-all hover:bg-black p-6 py-2 rounded-full cursor-pointer'><span className='h-7 w-7 flex items-center justify-center rounded-full  bg-black text-white '><IoPlayOutline/></span> Watch Video</button>
        </div>
      </div>
     <div className='h-16 w-16 md:h-20 md:w-20 rounded-full bg-white absolute right-5 md:right-20 top-20 md:top-30 flex flex-col items-center justify-center shadow-lg'>
  <p className='text-[8px] md:text-[10px] font-bold'>20% OFF</p>
  <span className='text-[6px] md:text-[8px]'>For</span>
  <p className='text-[6px] md:text-[8px] font-medium text-center px-1'>New Customers</p>
</div>
    </header>
  )
}

export default Hero
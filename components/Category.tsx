import { dmSans, playfair } from '@/app/fonts'
import React from 'react'
import CategoriesCard from './CategoriesCard'
import {CategoriesCardData} from '../data/categoriesCardData.js'
import { FaArrowRightLong } from 'react-icons/fa6'
import Image from 'next/image'

const Category = () => {
  return (
    <div className='w-full h-full bg-white flex items-center flex-col mt-10 mb-10'>
      <h2 className={`${playfair.className} font-bold text-2xl`}>Shop By Categories</h2>

      <div className='md:flex  items-center justify-around w-full mt-5 mb-5'> 
        {CategoriesCardData.map((item)=>{
            return  <CategoriesCard key={item.id} image={item.image} title={item.title} products={item.products}/>
        })}
        
      </div>

      <div className='flex mx-15 p-5 items-center justify-between rounded-md  bg-[#F7DDDA]'>
       <div className='w-[40%]   '>
               <p className={`${dmSans.className} uppercase text-[#BB6375] `}>Glow Every Day</p>
               <h3 className={`${playfair.className} font-bold text-[3rem] `} >Skincare That <span className='text-[#BB6375]'>Loves</span>
 You Back   </h3>
               <p className='mt-5'>Flat 20% off on our best-selling products.
Limited time offer!</p>
                 <button className='flex items-center justify-center mt-3 text-white gap-2 bg-black p-6 py-2 rounded-full cursor-pointer hover:bg-white transition-all hover:text-black'>Shop Now <FaArrowRightLong className='mt-1 hover:text-black'/> </button>
             </div>
        <div >
           <Image 
           src={'/images/image6.png'}
           alt='Glow Cream'
           width={400}
           height={400}
           className='mt-10'
           
           />
        </div>
        <div className='flex flex-col'>
           <div>
            <h4 className={`${playfair.className} font-bold text-[3rem] text-[#BB6375] `}>10K+</h4>
            <p>Happy Customers</p>
           </div>
           <div></div>
             <h4 className={`${playfair.className} font-bold text-[3rem] text-[#BB6375]`}>4.8</h4>
            <p>Average Rating</p>
        </div>
      </div>
    </div>
  )
}

export default Category

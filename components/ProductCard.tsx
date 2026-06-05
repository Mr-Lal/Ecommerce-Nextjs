import Image from 'next/image'
import React from 'react'

const ProductCard = () => {
  return (
    <div >
      <Image 
      src={'/images/image7.png'}
      alt='hkdfj'
      width={200}
      height={200}
      className='rounded-md'
      />
 <div className='p-4'>
         <h6 className='font-bold'>Vitamin C Serum</h6>
      <div className='flex items-center gap-2 mt-1 mb-1 '>
        <h6>ratting</h6>
        <span>(128)</span>
      </div>
      <div className='flex items-center justify-between w-full '>
        <div className='flex items-center gap-2'><h6>Rs899</h6>
        <del className='text-gray-700'>Rs 1199</del></div>
        <p>cart</p>
      </div>
 </div>
      
    </div>
  )
}

export default ProductCard

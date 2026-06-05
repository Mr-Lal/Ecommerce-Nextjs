import Image from 'next/image'
import React from 'react'
import {dmSans} from '@/app/fonts'

const CategoriesCard = ({image,title,products}) => {
  return (
    <div className='flex items-center gap-1 flex-col mb-3 mt-2  '>
      <Image 
      src={image}
      height={180}
      width={180}
      alt={title}
      className='rounded-md hover:scale-200 transition-all w-40 h-40 overflow-hidden'
      />
      <h3 className={`dmSans.className font-bold`}>{title}</h3>
      <h4>{products} Products</h4>
    </div>
  )
}

export default CategoriesCard

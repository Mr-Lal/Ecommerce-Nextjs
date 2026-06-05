import { CategoriesCardData } from '@/data/categoriesCardData'
import React from 'react'
import CategoriesCard from './CategoriesCard'
import { playfair } from '@/app/fonts'
import ProductCard from './ProductCard'

const ProductPage = () => {
  return (
    <div className='flex mx-5 items-center flex-col'>
      <div className='flex items-center justify-between w-full'>
        <h5 className={`${playfair.className} font-bold text-[2rem] `}>Our Bestselling Products</h5>
        <button className='px-1 rounded-full cursor-pointer hover:bg-gray-200 py-1  border border-black'>View All</button>
      </div>
      <div className='flex items-center justify-around w-full  mt-4'>
        {/* {CategoriesCardData.map((item)=>{
            return <CategoriesCard title={item.title} products={item.products} image={item.image}/>
        })} */}

        <ProductCard/>
      </div>
    </div>
  )
}

export default ProductPage

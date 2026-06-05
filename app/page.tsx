import Category from '@/components/Category';
import ProductPage from '@/components/ProductPage';
import dynamic from 'next/dynamic';
import React from 'react'
const Hero = dynamic(() => import("@/components/Hero"));
const page  = () => {
  return (
    <div>
      <Hero/>
      <Category/>
      <ProductPage/>
    </div>
  )
}

export default page

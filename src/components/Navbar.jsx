import React from 'react'
import{
    FaApple,
    FaSearch,
    FaHamburger,
    FaShoppingBag
    
    
    
}from "react-icons/fa"

const Navbar =()=> {
  return (
  <nav className='flex justify-center gap-10 items-center mt-4  max-md:justify-between px-6'>
    <div>
      <FaApple className='text-xl'/>
    </div>
    <div className="flex gap-10 text-sm cursor-pointer max-md:hidden ">
      <span>Store</span>
      <span>Mac</span>
      <span>ipad</span>
      <span>iphone</span>
      <span>Watch</span>
      <span>Airpods</span>
      <span>Tv&Home</span>
      <span>Entertainment</span>
      <span>Accesories</span>
      <span>Support</span>

    </div>
    <div className='flex gap-10 max-md:gap-5 text-sm'>
      <FaSearch/>
      <FaShoppingBag/>
      <FaHamburger className='lg:hidden ' />
      
    </div>
    
      </nav>
 
  )
}

export default Navbar
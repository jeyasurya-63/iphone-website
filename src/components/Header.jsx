import React from 'react'
import macbook from '../assets/image/macbook.jpeg'

const Header = () => {
  return (
   <div className='mt-4 relative'>
    <img className='w-full h-full p-2 rounded-2xl ' src={macbook} alt="" />
    <div>
    
    <button className='mt-2 px-6 py-3 absolute  left-2/4 top-60 text-blue-400 border border-blue-400 rounded-full bg-slate-200 w-fit h-fit text-xl hover:text-black max-[1000px]:hidden'> Buy</button>
    </div>
   </div>
  )
}

export default Header
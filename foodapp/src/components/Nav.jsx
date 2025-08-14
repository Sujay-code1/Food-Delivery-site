import React, { useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";
import { BsCartCheck } from "react-icons/bs";
import { useContext } from 'react';
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';

function Nav() {

  let {input, setInput,  setCategory,  setShowCart} = useContext(dataContext);
   useEffect(()=>{
  if(input.trim() === ""){
    setCategory(food_items);
  } else {
    let newList = food_items.filter((item)=>
      item.food_name.toLowerCase().includes(input.toLowerCase())
    )
    setCategory(newList);
  }
},[input])

let items = useSelector(state=>state.cart)

  return (
    <nav className='fixed top-0 left-0 w-full z-0 shadow-md'>
    <div className='w-full h-[80px] flex items-center justify-between px-4 md:px-8 bg-orange-400'>
      
      {/* Logo */}
      <div className='h-[50px] w-[50px] flex justify-center items-center'>
        <MdFastfood className='w-[25px] h-[50px] text-white md:w-[30px] md:h-[60px]' />
      </div>

      {/* Search */}
      <form className='flex items-center bg-amber-50 rounded w-[50%] px-2 py-1 md:w-[60%] md:px-5 md:py-3' 
        onSubmit= {(e)=>e.preventDefault()}>
        
        <IoIosSearch className='mr-2 md:mr-3 w-[20px] h-[20px] md:w-[25px] md:h-[25px]'/>
        <input 
          type='text' 
          placeholder='Search Dishes' 
          className='w-full outline-none bg-transparent text-sm md:text-base' 
          onChange={(e)=>setInput(e.target.value)}
          value={input}
       
       />

      </form>

      {/* Cart */}
      <div className='h-[50px] w-[50px] flex justify-center items-center relative md:h-[60px] md:w-[60px]' >
        <span className='absolute top-0 right-0 text-orange-400 bg-amber-50 rounded-full h-4 w-4 md:h-5 md:w-5 flex items-center justify-center text-xs md:text-sm font-bold'>{items.length}</span>
        <BsCartCheck 
        className='w-[25px] h-[25px] md:w-[30px] md:h-[30px] text-white cursor-pointer' 
        onClick={()=>setShowCart(true)}/>
        
      </div>

    </div>
    </nav>
  )
}

export default Nav;

import React from 'react'
import { food_items } from "../food";
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';


function Card({id, name, type, image, price}) {

  let dispatch = useDispatch();

  return (
    <div className='w-[300px] h-[350px] bg-[#f2f2f2] p-4 rounded-lg '>
      <div className='w-[100%] h-[60%] overflow-hidden rounded-lg'>
        <img src={image} alt={name} className='object-cover'/>
      </div>

      <div className='text-2xl font-semibold'>
        <h3>{name}</h3>
      </div>
      <div className='w-full flex justify-between items-center mt-5 mb-5'>
        <div>{price}</div>
        <div>
          {type}
        </div>
      </div>
      {/* <div className='flex justify-center items-center bg-orange-400 h-fit  text-xl font-bold text-white px-2 py-2 rounded-xl hover:bg-amber-600'> */}
        <button className='cursor-pointer w-full bg-orange-400 text-white text-xl font-bold rounded-xl hover:bg-amber-600 h-[40px]'
        
        onClick={  ()=>{
          console.log("Dispatching:", { id, name, image, price, type });
         dispatch(AddItem({id, name, image, price, type}))
          toast("item added")
       
        }} >Add to Dish</button>
      {/* </div> */}
    </div>
  )
}

export default Card

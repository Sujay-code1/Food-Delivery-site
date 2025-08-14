import React, { useState } from 'react';
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { IncrementQty, RemoveItem, DecrementQty } from '../redux/cartSlice';

function Card2({name, price, image, id, qty}) {
  
  let dispatch = useDispatch()

  return (
    <div className="w-[90%] max-w-[600px] h-[120px] m-3 p-4 shadow-lg rounded-lg flex justify-between items-center bg-white">
      
      {/* Image and Info */}
      <div className="flex w-[60%] h-full gap-4">
        {/* Image */}
        <div className="w-[50%] h-full rounded-lg overflow-hidden">
          <img
            src={image}
            alt="image"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Title + Quantity Controls */}
        <div className="flex flex-col justify-between py-1 w-[50%]">
          <h3 className="text-l text-gray-700 font-semobild">{name}</h3>

          <div className="w-[100px] h-[40px] bg-slate-200 flex justify-center items-center border-2 border-amber-400 rounded overflow-hidden text-xl">
            <button
               onClick={()=>{dispatch(DecrementQty(id))}}
              className="w-[30%] h-full flex justify-center items-center hover:bg-gray-300 transition cursor-pointer"
            >
              -
            </button>
            <span className="w-[40%] h-full bg-slate-300 flex justify-center items-center">
              {qty}
            </span>
            <button
              onClick={()=>{dispatch(IncrementQty(id))}}
              className="w-[30%] h-full flex justify-center items-center hover:bg-gray-300 transition cursor-pointer"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Price and Delete Icon */}
      <div className="flex flex-col justify-between items-end h-full py-1">
        <span className="text-xl text-orange-500 font-semibold">{price}</span>
        <RiDeleteBin6Line className="w-6 h-6 text-red-500 cursor-pointer hover:scale-110 transition" onClick={()=>dispatch(RemoveItem(id))} />
      </div>
    </div>
  );
}

export default Card2;

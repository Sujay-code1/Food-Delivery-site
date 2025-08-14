import React, { useContext } from 'react'
import Nav from '../components/Nav'
import Categories from '../Category'
import Card from '../components/Card'
import { food_items } from '../food'
import Footer from '../components/Footer'
import { dataContext } from '../context/UserContext'
import { RxCross2 } from "react-icons/rx";
import Card2 from '../components/Card2'
import { useSelector } from 'react-redux'
import {toast} from "react-toastify"


function Home() {
  let { category, setCategory, showCart, setShowCart } = useContext(dataContext)

  const filter = (category) => {
    if (category === "All") {
      setCategory(food_items)
    } else {
      let newList = food_items.filter((item) => (item.food_Category === category))
      setCategory(newList);
    }
  }

  let items = useSelector(state => state.cart)

  let subtotal = items.reduce((total, item) => total + item.qty*item.price, 0)
  let deliveryFee = 20;
  let taxes = subtotal * 0.5 / 100;
  let total = subtotal + deliveryFee + taxes

  return (
    <div className='w-full bg-[#fff] min-h-screen'>
      <Nav />

      <div className='flex flex-wrap justify-center items-center gap-4 mt-[85px] p-3 cursor-pointer'>
        {Categories.map((item, index) => (
          <div
            key={index}
            className='h-[120px] w-[120px] sm:h-[140px] sm:w-[140px] bg-[#f2f2f2] rounded-md p-4 sm:p-6 text-[16px] sm:text-[20px] font-semibold shadow-xl hover:bg-amber-200 transition-all duration-500 flex flex-col justify-center items-center'
            onClick={() => filter(item.name)}
          >
            <div className='text-2xl mb-1'>{item.icon}</div>
            <div>{item.name}</div>
          </div>
        ))}
      </div>

      <div className='flex flex-wrap justify-center items-center gap-4 p-3'>
        {category.map(item => (
          <Card
            key={item.id}
            id={item.id}
            name={item.food_name}
            price={item.price}
            image={item.food_image}
            type={item.food_type}
          />
        ))}
      </div>

      <div className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 transition-all duration-500 bg-white shadow-xl ${showCart ? "translate-x-0" : "translate-x-full"} overflow-auto`}>
        <header className='w-[100%] flex justify-between items-center p-5'>
          <span className='text-xl text-orange-400 text-bold'>Order Items</span>
          <RxCross2
            className='text-2xl text-bold cursor-pointer text-orange-400'
            onClick={() => setShowCart(false)}
          />
        </header>

     {items.length> 0 ? 
      <>
        <div className='w-full mt-[-30px] flex flex-col'>
          {items.map((item) => (
            <Card2
              key={item.id}
              name={item.name}
              price={item.price}
              image={item.image}
              id={item.id}
              qty={item.qty}
            />
          ))}
        </div>

        {/* Order Summary */}
        <div className='w-full border-t-2 border-gray-600 mt-7 flex flex-col gap-4 p-8'>
          <div className='w-full flex justify-between items-center'>
            <span className='text-lg text-gray-600 font-semibold'>Subtotal</span>
            <span className='text-orange-400 font-semibold text-lg'>{subtotal}</span>
          </div>
          <div className='w-full flex justify-between items-center'>
            <span className='text-lg text-gray-600 font-semibold'>Delivery Fee</span>
            <span className='text-orange-400 font-semibold text-lg'>{deliveryFee}</span>
          </div>
          <div className='w-full flex justify-between items-center'>
            <span className='text-lg text-gray-600 font-semibold'>Taxes</span>
            <span className='text-orange-400 font-semibold text-lg'>{taxes.toFixed(2)}</span>
          </div>
          <div className='w-full flex justify-between items-center border-t pt-2'>
            <span className='text-lg font-bold'>Total</span>
            <span className='text-orange-500 font-bold text-lg'>{total.toFixed(2)}</span>
          </div>
         <button
  className='w-full bg-orange-400 p-3 rounded-lg hover:bg-amber-600 transition-all text-white text-xl font-bold cursor-pointer'
  onClick={() => { toast.success("Order Placed") }}
>
  Place Order
</button>
          
        </div>
        </>:
        <div className='text-center text-2xl text-orange-400 font-semibold pt-5'>Empty Card</div>}
         
      </div>

      <Footer />
    </div>
  )
}

export default Home

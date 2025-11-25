import React from 'react'
import './Cart.css'
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext.jsx'
import { Routes, Route, useNavigate } from 'react-router-dom'


function Cart() {

  const { cartItems, food_list, removeFromCart, getTotalCartAmount,url} = useContext(StoreContext);
  const navigate = useNavigate();
  const hasItems = Object.values(cartItems).some(q => q > 0);


  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
      </div>
      <br />
      <hr />
      {!hasItems ? (
        <div className="cart-empty">
          <p>Your cart is empty.</p>
          <button onClick={() => navigate('/')}>Browse menu</button>
        </div>
      ) : (
        <>
          {food_list.map((item) => {
            if (cartItems[item._id] > 0) {
              return (
                <div key={item._id}>
                  <div className='cart-items-title cart-items-item'>
                    <img src={url+"/images/"+item.image} alt={item.name} />
                    <p>{item.name}</p>
                    <p>${item.price.toFixed(2)}</p>
                    <p>{cartItems[item._id]}</p>
                    <p>${(item.price * cartItems[item._id]).toFixed(2)}</p>
                    <p onClick={() => removeFromCart(item._id)} className='cross'>x</p>
                  </div>
                  <hr />
                </div>
              )
            }
            return null;
          })}

          <div className="cart-bottom">
            <div className="cart-total">
              <h2>Cart Totals</h2>
              <div>
                <div className="cart-total-details">
                  <p>Subtotal</p>
                  <p>${getTotalCartAmount()}</p>
                </div>
                <hr />
                <div className="cart-total-details">
                  <p>Delivery</p>
                  <p>${2}</p>
                </div>
                <hr />
                <div className="cart-total-details">
                  <p>Total</p>
                  <p>${getTotalCartAmount() + 2}</p>
                </div>
              </div>
              <button disabled={getTotalCartAmount() === 0} onClick={()=>navigate('/order')}>Proceed to checkout</button>
            </div>

            <div className="cart-promocode">
              <div>
                <p>If you have a promo code, enter it below:</p>
                <div className="cart-promocode-input">
                  <input type="text" placeholder='Promo code' />
                  <button>Apply</button>

                </div>

              </div>

            </div>

          </div>
        </>
      )}





    </div>
  )
}

export default Cart
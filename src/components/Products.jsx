
import React from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { addToCart, clearCart, removeFromCart } from "../app/cartSlice";
// const Products = () => {
//   const dispatch=useDispatch()
//   const products=useSelector((state)=>   state.cart.products           )
//   const cart=useSelector((state)=> state.cart.cart           )

//   const totalPrice=cart.reduce( (total,item) => total+=   item.price ,0  )
//   console.log(totalPrice);
//   //   name:'hasan'
//   // }]
//   console.log(cart);
//   return (


//     <div>
// <h1>The products listed</h1>
// <div className='main'>

//   {
// products.map((item)=>(

// <div className='product'>
//   <div className='item'>

//   <h1>{item.name}</h1>
// <h1>{item.price}</h1>
//   </div>
// <button className='button'    onClick={()=>{dispatch(addToCart(item))}}          >Add To Cart</button>

// </div>

// ))


//   }
// </div>


// <div className="display">

// <h1>the prodcuts are </h1>
// <div>
// {


// cart.map((item) => (               

// <div  >

// <h1>{item.name}</h1>
// <h1>{item.price}</h1>
// <button className='button' onClick={()=>{dispatch(removeFromCart(item.id))}}>remove from Cart</button>
// </div>






// ))



// }


// </div>






// </div>
// <div className="total">
// <p>  <strong>Total Items:</strong>   {cart.length} Rs</p>
// <p>  <strong>TotalPrice:</strong>   {totalPrice} Rs</p>



// </div>


//     </div>
//   )
// }

// export default Products



import { useDispatch, useSelector } from "react-redux";
import "./style.css";
import { addToCart, clearCart, removeFromCart } from "../app/cartSlice";

const Products = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.cart.products);
  const cart = useSelector((state) => state.cart.cart);

  console.log("cart = ", cart);

  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <>
      <div className="cart-container">
        <h1 className="cart-title"> 🛒 Shopping Cart</h1>

        {/* product section */}
        <div className="product-section">
          <h2 className="section-title">🛍️ Products</h2>
          <div className="products-list">
            {products.map((p) => (
              <div key={p.id} className="product-card">
                <div className="product-info">
                  <span className="product-name">{p.name}</span>
                  <span className="product-price">{p.price}</span>
                </div>
                <button
                  className="btn add-btn"
                  onClick={() => dispatch(addToCart(p))}
                >
                  Add to cart
                </button>
              </div>
            ))}
          </div>
        </div>
        <hr className="divider" />

        {/* cart section */}
        <div className="cart-section">
          <h2 className="section-title">🛒 Your Cart</h2>
          {cart.length == 0 ? (
            <p className="empty-cart">No items in the cart</p>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <span className="item-name">{item.name}</span>
                    <span className="item-price">{item.price}</span>
                    <button
                      className="btn remove-btn"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <hr className="divider" />
        <div className="cart-summary">
          <p>
            <strong>Total Items:</strong> {cart.length}
          </p>
          <p>
            <strong>Total Price:</strong>  {totalPrice} RS
          </p>

          <button
            className="btn clear-btn"
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </button>
        </div>
      </div>
    </>
  );
};

export default Products;


























// import { useDispatch, useSelector } from "react-redux";
// import "./Product.css";
// import { addToCart, clearCart, removeFromCart } from "../app/cartSlice";

// const Products = () => {
//   const dispatch = useDispatch();
//   const products = useSelector((state) => state.cart.products);
//   const cart = useSelector((state) => state.cart.cart);

//   console.log("cart = ", cart);

//   const totalPrice = cart.reduce((total, item) => total + item.price, 0);

//   return (
//     <>
//       <div className="cart-container">
//         <h1 className="cart-title"> 🛒 Shopping Cart</h1>

//         {/* product section */}
//         <div className="product-section">
//           <h2 className="section-title">🛍️ Products</h2>
//           <div className="products-list">
//             {products.map((p) => (
//               <div key={p.id} className="product-card">
//                 <div className="product-info">
//                   <span className="product-name">{p.name}</span>
//                   <span className="product-price">{p.price}</span>
//                 </div>
//                 <button
//                   className="btn add-btn"
//                   onClick={() => dispatch(addToCart(p))}
//                 >
//                   Add to cart
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>
//         <hr className="divider" />

//         {/* cart section */}
//         <div className="cart-section">
//           <h2 className="section-title">🛒 Your Cart</h2>
//           {cart.length == 0 ? (
//             <p className="empty-cart">No items in the cart</p>
//           ) : (
//             <>
//               <div className="cart-items">
//                 {cart.map((item) => (
//                   <div key={item.id} className="cart-item">
//                     <span className="item-name">{item.name}</span>
//                     <span className="item-price">{item.price}</span>
//                     <button
//                       className="btn remove-btn"
//                       onClick={() => dispatch(removeFromCart(item.id))}
//                     >
//                       Remove
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </>
//           )}
//         </div>

//         <hr className="divider" />
//         <div className="cart-summary">
//           <p>
//             <strong>Total Items:</strong> {cart.length}
//           </p>
//           <p>
//             <strong>Total Price:</strong> ₹ {totalPrice}
//           </p>
          
//           <button
//             className="btn clear-btn"
//             onClick={() => dispatch(clearCart())}
//           >
//             Clear Cart
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Products;

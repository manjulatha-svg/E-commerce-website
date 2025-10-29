// import React from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { increaseQuantity, decreaseQuantity, removeFromCart } from '../Features/cartSlice.js';

// const CartPage = () => {
//   const dispatch = useDispatch();
//   const { items } = useSelector(state => state.cart);

//   const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

//   if (items.length === 0) return <h2>Your cart is empty</h2>;

//   return (
//     <div>
//       {items.map(item => (
//         <div key={item.id}>
//           <h4>{item.title}</h4>
//           <p>${item.price} × {item.quantity}</p>
//           <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
//           <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
//           <button onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
//         </div>
//       ))}
//       <h3>Total: ${total.toFixed(2)}</h3>
//     </div>
//   );
// };

// export default CartPage;





import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increaseQuantity, decreaseQuantity, removeFromCart } from '../Features/cartSlice.js';
import '../Pages/cart.css';

const CartPage = () => {
  const dispatch = useDispatch();
  const { items } = useSelector(state => state.cart);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) return <h2 className="empty-cart">Your cart is empty</h2>;

  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Shopping Cart</h2>
      <div className="cart-items">
        {items.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} className="cart-item-image" />
            <div className="cart-item-details">
              <h4 className="cart-item-title">{item.title}</h4>
              <p className="cart-item-price">${item.price.toFixed(2)} × {item.quantity}</p>
              <div className="cart-item-actions">
                <button className="qty-btn" onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
                <button className="qty-btn" onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                <button className="remove-btn" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-total">
        <h3>Total: ${total.toFixed(2)}</h3>
      </div>
    </div>
  );
};

export default CartPage;

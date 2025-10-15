import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increaseQuantity, decreaseQuantity, clearCart } from "../store/cartSlice";
import { Link } from "react-router-dom";

const ShoppingCart = () => {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  return (
    <div style={{ padding: "20px" }}>
      <header style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <Link to="/products">Back to Products</Link>
        <div>Cart: {cart.totalQuantity}</div>
      </header>

      <h1>Shopping Cart</h1>

      {cart.items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cart.items.map(item => (
            <div key={item.id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
              <h3>{item.name}</h3>
              <p>Unit Price: ${item.price}</p>
              <p>Quantity: {item.quantity}</p>
              <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
              <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
            </div>
          ))}

          <h2>Total Items: {cart.totalQuantity}</h2>
          <h2>Total Price: ${cart.totalPrice}</h2>

          <button onClick={() => alert("Coming Soon")}>Checkout</button>
          <button onClick={() => dispatch(clearCart())} style={{ marginLeft: "10px" }}>Clear Cart</button>
        </div>
      )}
    </div>
  );
};

export default ShoppingCart;

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { Link } from "react-router-dom";

const products = [
  { id: 1, name: "Monstera", price: 25, category: "Tropical" },
  { id: 2, name: "Fiddle Leaf Fig", price: 40, category: "Tropical" },
  { id: 3, name: "Snake Plant", price: 20, category: "Succulent" },
  { id: 4, name: "Aloe Vera", price: 15, category: "Succulent" },
  { id: 5, name: "Peace Lily", price: 30, category: "Flowering" },
  { id: 6, name: "Orchid", price: 50, category: "Flowering" }
];

const ProductList = () => {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);

  return (
    <div style={{ padding: "20px" }}>
      <header style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart: {cart.totalQuantity}</Link>
      </header>

      <h1>Our Plants</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map(product => {
          const inCart = cart.items.find(i => i.id === product.id);
          return (
            <div key={product.id} style={{ border: "1px solid #ccc", padding: "10px", width: "200px" }}>
              <h3>{product.name}</h3>
              <p>Price: ${product.price}</p>
              <p>Category: {product.category}</p>
              <button 
                onClick={() => dispatch(addToCart(product))}
                disabled={!!inCart}
              >
                {inCart ? "Added" : "Add to Cart"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductList;

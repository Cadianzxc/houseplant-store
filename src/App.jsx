import { Routes, Route, Link } from "react-router-dom";
import ProductList from "./pages/ProductList";
import ShoppingCart from "./pages/ShoppingCart";

function App() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={
        <div style={{
          backgroundColor: "#4caf50",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
          flexDirection: "column"
        }}>
          <h1>Carl’s Houseplant Haven</h1>
          <p>Welcome to Carl John Albert Rosas’ Houseplant Store!</p>
          <Link to="/products" style={{
            marginTop: "20px",
            background: "#388e3c",
            padding: "10px 20px",
            borderRadius: "6px",
            color: "white",
            textDecoration: "none"
          }}>Get Started</Link>
        </div>
      } />

      {/* Product Listing Page */}
      <Route path="/products" element={<ProductList />} />

      {/* Shopping Cart Page */}
      <Route path="/cart" element={<ShoppingCart />} />
    </Routes>
  );
}

export default App;

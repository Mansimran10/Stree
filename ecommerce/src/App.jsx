import "./App.css";
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Home from "./components/Home";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Product from "./components/Product";
import CartState from "./context/CartState";
import Cart from "./components/Cart";
function App() {
  return (
    <Router>
      <CartState>
        <div className="main">
          <Nav />
          <div className="container">
            <Routes>
              <Route path="/home" element={<Home />} /> {/* default */}
              <Route path="/cart" element={<Cart />} />
              <Route
                path="/clothes"
                element={<Product category="clothes"></Product>}
              ></Route>
              <Route
                path="/jewelery"
                element={<Product category="accessories"></Product>}
              ></Route>
              <Route
                path="/shoes"
                element={<Product category="shoes"></Product>}
              ></Route>
              <Route path="/" element={<Login></Login>} />
              <Route path="/signup" element={<Signup></Signup>} />
            </Routes>
          </div>

          <Footer></Footer>
        </div>
      </CartState>
    </Router>
  );
}

export default App;

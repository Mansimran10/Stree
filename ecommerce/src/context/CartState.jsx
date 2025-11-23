import CartContext from "./CartContext";
import { useState } from "react";

export default function CartState({ children }) {
  const [cartItems, setItems] = useState([]);

  // ✅ Add item to cart
  function AddItem(obj) {
    setItems((prev) => [...prev, obj]);
  }

  // ✅ Remove item from cart
  function RemoveItem(id) {
    setItems((prev) => prev.filter((item) => item._id !== id));
  }

  return (
    <CartContext.Provider value={{ cartItems, AddItem, RemoveItem }}>
      {children}
    </CartContext.Provider>
  );
}

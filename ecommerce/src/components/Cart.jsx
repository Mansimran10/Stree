import { useContext, useEffect } from "react";
import CartContext from "../context/CartContext";
import CartItem from "./CartItem";
import { useNavigate } from "react-router-dom";
export default function Cart() {
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Login First");
      navigate("/"); // redirect if already logged in
    }
  }, [navigate]);
  const { cartItems } = useContext(CartContext);

  return (
    <>
      <div style={{ display: "flex", gap: "20px", marginTop: "50px" }}>
        {cartItems.length > 0 ? (
          cartItems.map((item) => (
            <CartItem
              key={item._id}
              _id={item._id}
              title={item.title}
              description={item.description}
              img={item.img}
            />
          ))
        ) : (
          <p style={{ textAlign: "center", marginTop: "20px" }}>
            Cart is empty 🛒
          </p>
        )}
      </div>
    </>
  );
}

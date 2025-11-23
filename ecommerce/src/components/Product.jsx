import axios from "axios";
import ProductItem from "./ProductItem";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
export default function Product(props) {
  const [ProductArray, setArray] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Login First");
      navigate("/"); // redirect if already logged in
    }
  }, [navigate]);
  async function fetchProduct() {
    try {
      let res = await axios.get(
        `http://localhost:3000/product/category/${props.category}`
      );
      setArray(res.data); // set API ka response
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  }

  useEffect(() => {
    fetchProduct();
  }, [props.category]);

  return (
    <div
      className=" ProductDiv"
      style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}
    >
      {ProductArray.length > 0 ? (
        ProductArray.map((ele) => (
          <ProductItem
            key={ele._id}
            _id={ele._id}
            title={ele.name}
            description={ele.description}
            img={ele.image}
            price={ele.price}
          />
        ))
      ) : (
        <p>No products found for {props.category}</p>
      )}
    </div>
  );
}

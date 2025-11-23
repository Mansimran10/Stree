import { FaRupeeSign } from "react-icons/fa";
import CartContext from "../context/CartContext";
import { useContext } from "react";
export default function ProductItem(props) {
  const { AddItem } = useContext(CartContext);
  return (
    <>
      <div class="card" style={{ width: "18rem" }}>
        <img
          src={props.img}
          style={{ height: "220px", width: "180px", marginLeft: "50px" }}
          class="card-img-top"
          alt="..."
        />
        <div class="card-body">
          <h5 class="card-title">{props.title}</h5>
          <p class="card-text">
            <FaRupeeSign />
            {props.price}
          </p>
          <p class="card-text">{props.description}</p>
          <button
            class="btn btn-primary"
            onClick={() => {
              AddItem({
                key: props._id,
                _id: props._id,
                title: props.title,
                price: props.price,
                description: props.description,
                img: props.img,
              });
            }}
          >
            Add To Cart
          </button>
        </div>
      </div>
    </>
  );
}

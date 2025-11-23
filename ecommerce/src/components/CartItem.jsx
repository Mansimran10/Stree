import { useContext } from "react";
import CartContext from "../context/CartContext";
export default function CartItem(props) {
  const { RemoveItem } = useContext(CartContext);
  return (
    <>
      {" "}
      <div class="card" >
        <img
          src={props.img}
          style={{ height: "100px", width: "100px", marginLeft: "50px" }}
          class="card-img-top"
          alt="..."
        ></img>
        <div class="card-header">{props.title}</div>
        <div class="card-body">
          <p class="card-text">{props.description}</p>
          <button
            class="btn btn-primary"
            onClick={() => {
              console.log("Removing:", props._id);
              RemoveItem(props._id);
            }}
          >
            Remove
          </button>
        </div>
      </div>
    </>
  );
}

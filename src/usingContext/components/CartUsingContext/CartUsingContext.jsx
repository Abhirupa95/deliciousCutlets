import CartContext from "../Context/CartContext";
import { useContext } from "react";

function CartUsingContext() {
  const { cart } = useContext(CartContext);
  const cartList = Object.values(cart);

  let totalPrice = 0;
  function getTotal() {
    cartList.forEach((cartItem) => {
      totalPrice += cartItem.quantity * cartItem.price;
    });
    return totalPrice;
  }

  if (cartList.length === 0) {
    return (
      <div>
        <p> No items added yet</p>
      </div>
    );
  } else {
    return (
      <>
        {/* <p>{JSON.stringify(cartList)}</p> */}
        <ol>
          {cartList.map((cartItem, index) => {
            return (
              <li key={index}>
                <h2>{cartItem.title}</h2>
                <h2>Qty: {cartItem.quantity}</h2>
                <h2>Price: Rs.{cartItem.price}</h2>
                <hr />
              </li>
            );
          })}
        </ol>
        <h1> Total Price - Rs. {getTotal()} </h1>
      </>
    );
  }
}

export default CartUsingContext;

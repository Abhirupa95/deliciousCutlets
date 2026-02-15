import { Button } from "flowbite-react";
import { useCart } from "../../context/cartContext";
import { toast } from "react-toastify";

function AddToCartButton({ product }) {
  const { cart, increaseQuantity, decreaseQuantity } = useCart();
  function addQuantity() {
    increaseQuantity(product);
    toast.success("Added to cart");
  }
  function subtractQuantity() {
    decreaseQuantity(product);
    toast.success("Removed from cart");
  }

  let quantity = cart[product.id] ? cart[product.id].quantity : 0;
  if (quantity > 0) {
    return (
      <div className="flex justify-center">
        <Button pill={true} color="dark" size="sm" onClick={addQuantity}>
          +
        </Button>
        <span className="px-2">{quantity}</span>
        <Button pill={true} color="dark" size="sm" onClick={subtractQuantity}>
          -
        </Button>
      </div>
    );
  } else {
    return (
      <div>
        <Button color="dark" size="sm" onClick={addQuantity}>
          Add to cart
        </Button>
      </div>
    );
  }
}

export default AddToCartButton;

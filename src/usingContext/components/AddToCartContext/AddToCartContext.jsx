import './AddToCartContext.css'
import CartContext from '../../Context/CartContext';
import { useContext } from "react";

function AddToCartContext({product}) {

    const { cart, increaseQuantity, decreaseQuantity } = useContext(CartContext);

    function addQuantity() {
        increaseQuantity(product);
    } 
    function subtractQuantity() {
        decreaseQuantity(product)
    }

    let quantity = cart[product.id] ? cart[product.id].quantity : 0;

    if (quantity > 0) {
        return (
            <div>
                <button className="btn-primary" onClick={addQuantity}>+</button>
                <span className='quantity'> {quantity} </span>
                <button className="btn-primary" onClick={subtractQuantity}>-</button>
            </div>
        );
    } else {
        return (
            <button className="btn-primary" onClick={addQuantity}> Add To Cart </button>
        )
    }

   
}

export default AddToCartContext;
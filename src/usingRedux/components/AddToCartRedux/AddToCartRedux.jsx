import './AddToCartRedux.css'
import { useSelector, useDispatch } from 'react-redux';
import { increaseQuantity, decreaseQuantity } from '../../Redux/Reducers/CartSlice';

function AddToCartRedux({product}) {
    const dispatch = useDispatch();
    const cart = useSelector((state) => {
        return state.cart.items;
    })

    let quantity = cart[product.id] ? cart[product.id].quantity : 0;

    // add 1 qty to cart
    function addQuantity() {
        dispatch(increaseQuantity(product)); 
    }

    // remove 1 qty from cart
    function subtractQuantity() {
        dispatch(decreaseQuantity(product));
    }

    if (quantity > 0) {
        return (
            <div>
                <button className="btn-primary" onClick={(addQuantity)}>+</button>
                <span className='quantity'> {quantity} </span>
                <button className="btn-primary" onClick={(subtractQuantity)}>-</button>
            </div>
        );
    } else {
        return (
            <button className="btn-primary" onClick={(addQuantity)}> Add To Cart </button>
        )
    }

}

export default AddToCartRedux;
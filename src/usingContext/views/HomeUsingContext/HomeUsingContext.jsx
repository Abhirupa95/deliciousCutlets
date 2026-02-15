
import ProductListContext from '../ProductListContext/ProductListContext';
import {useState} from 'react';
import CartContext from '../../Context/CartContext';
import CartUsingContext from '../../usingContext/components/CartUsingContext/CartUsingContext';
import './HomeUsingContext.css';

function Home() {
    const [cart, setCart] = useState({});
    
    function increaseQuantity(product) {
        const newCart = {...cart};
        if(!newCart[product.id]) {
            newCart[product.id] = {
                id: product.id,
                title: product.title,
                price: product.price,
                quantity: 0,
            }
        }
        newCart[product.id].quantity +=1;
        setCart(newCart);
    }

    function decreaseQuantity(product) {
        const newCart = {...cart};
        if(!newCart[product.id]) return;
      
        if (newCart[product.id] && newCart[product.id].quantity > 0) {
            newCart[product.id].quantity -=1;
        }

        if (newCart[product.id].quantity <= 0) {
            delete newCart[product.id];
        }
        setCart(newCart);
    }


    return (
        <div>
            <h1> Home </h1>
            <CartContext.Provider
                value={{cart, increaseQuantity, decreaseQuantity}}
            >   
         
                <div className='products'>
                     <ProductListContext />
                </div>
                <div className='cart'>
                    <h1> Cart </h1>
                    <CartUsingContext />
                 </div>
               
            </CartContext.Provider>
        </div>
    );

}

export default Home;
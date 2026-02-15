// using redux store
import { store } from '../../Redux/Store';
import { Provider } from 'react-redux';

import ProductListRedux from "../ProductListRedux/ProductListRedux";
// import Counter from '../../components/Counter';
import CartUsingRedux from "../../components/CartUsingRedux/CartUsingRedux";
import './Home.css';


function Home() {
    return (
      <Provider store={store}>
        <div>
            <div className="products">
               <ProductListRedux />
            </div>
            <div className="cart">
               <h1> Cart </h1>
               <CartUsingRedux />
            </div>
            
         </div>
      </Provider>
    )
}

export default Home;
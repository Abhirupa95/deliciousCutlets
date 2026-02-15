import ProductCardRedux from '../../../usingRedux/components/ProductCardRedux';
import './ProductListRedux.css';
import { useState, useEffect, memo } from 'react';
const products = [
    {   
        id: 1,
        title: "Samosa",
        price: 20,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDxY6fzSWJoTDb2-_SimvbgbDgMIHUHfKY3wVRqoCD&s",
        rating: 3,
    },
    {   
        id: 2,
        title: "Aloo Bonda",
        price: 25,
        img: "https://www.archanaskitchen.com/images/archanaskitchen/1-Author/Madhuli_Ajay/Aloo_Bonda_Deep_fried_snack_made_with_potato_filling_and_gram_flour_batter.jpg",
        rating: 4,
    },
    {
        id: 3,
        title: "Veg Cutlet",
        price: 30,
        img: "https://www.whiskaffair.com/wp-content/uploads/2020/09/Veg-Cutlet-2-3-500x500.jpg",
        rating: 5,
    },
    {  
        id: 4,
        title: "Paneer Cutlet",
        price: 35,
        img: "https://i0.wp.com/www.blissofcooking.com/wp-content/uploads/2017/07/Paneer-and-Vegetable-Cutlet-MOP.jpg?resize=740%2C493&ssl=1",
        rating: 3,
    },
    {
        id: 5,
        title: "Cheese Cutlet",
        price: 40,
        img: "https://www.merisaheli.com/wp-content/uploads/2021/01/vermicelli-potato-cutlet-sevai-1-1-500x500-1.jpg",
        rating: 4,
    },
    {
        id: 6,
        title: "Break Pakoda",
        price: 30,
        img: "https://media.dinedelicious.in/wp-content/uploads/2021/07/Bread-Pakora-7.jpg",
        rating: 2,
    },
    {
        id: 7,
        title: "Chicken Cutlet",
        price: 50,
        img: "https://www.thepetitecook.com/wp-content/uploads/2020/07/italian-breaded-chicken-cotolette-recipe.jpg",
        rating: 4,
    }
]

// mocking an api call 
function getProductsApi (callback) {
    setTimeout(function() {
      callback(products);
    }, 1000);
}



function ProductListRedux() {
    let [isLoading, setIsLoading] = useState(true);
    let [allProducts, setAllProducts] = useState([]);

    // useEffect would be called once on mounting
    // next everytime on state change of dependency array varaiables.
    useEffect(() => {
        console.log('loading useEffect...')
        // on mounting (first render)

        // Todo:fetch data from get products api
        getProductsApi(function(res) {

            // set our api response
            setAllProducts(res);
    
            // set loading to false
            setIsLoading(false);
        });
    
    }, [allProducts, isLoading]) // if this states changes, the getProductsApi will be called again.
    
    if (isLoading) {
        return <div>Loading...</div>;
    } else {
        return (
        <div>
        {
            allProducts.map(
                function(product) {
                    return (
                        <ProductCardRedux 
                            product={product}
                            key={product.id}
                        />
                    )
                }
            )
        }
        </div>
        )
    }
}
// using memo to rerender the child component

// to memomize a function we use useCallback

// ref -> retains value without rerendering

// state -> retains value and rerenders
export default memo(ProductListRedux);
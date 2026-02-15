import "./ProductCardContext.css"
import ProductRating from "../../../components/ProductRating";
import AddToCartContext from "../AddToCartContext/AddToCartContext";

function ProductCardContext({product}) {
    return (
        <div className="ProductCard">
            <h3> {product.title}</h3>
            <img src={product.img} alt={product.title} width={300} height={200}/>
            <p> Price : <b>{product.price} </b></p>
            {/* <h1> Rating: {product.rating}</h1> */}
            <ProductRating rating={product.rating} maxRating={5} size={1}/>
            <AddToCartContext 
                product={product}
            />
        </div>
    )
}

export default ProductCardContext;
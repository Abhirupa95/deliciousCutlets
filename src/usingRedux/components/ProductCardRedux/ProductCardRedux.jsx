import "./ProductCardRedux.css";
import ProductRating from "../../../components/ProductRating/ProductRating";
import AddToCartRedux from "../AddToCartRedux/AddToCartRedux";

function ProductCardRedux({ product }) {
  return (
    <div className="ProductCard">
      <h3> {product.title}</h3>
      <img src={product.img} alt={product.title} width={300} height={200} />
      <p>
        {" "}
        Price : <b>{product.price} </b>
      </p>
      {/* <h1> Rating: {product.rating}</h1> */}
      <ProductRating rating={product.rating} maxRating={5} size={1} />
      <AddToCartRedux product={product} />
    </div>
  );
}

export default ProductCardRedux;

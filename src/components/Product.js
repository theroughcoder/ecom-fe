import { Link } from "react-router-dom";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Rating from "./Rating";
import { useContext, useState } from "react";
import { Store } from "../Store";
import axios from "axios";

function Product(prop) {
  const { product } = prop;
  const { state, dispatch: ctxDispatch } = useContext(Store);
  const {
    cart: { cartItems },
  } = state;
  const [updating, setUpdating] = useState(false);

  const cartItem = cartItems.find((x) => x.id === product.id);
  const qtyInCart = cartItem ? cartItem.quantity : 0;

  const updateQuantity = async (quantity) => {
    if (quantity <= 0) {
      ctxDispatch({ type: "CART_REMOVE_ITEM", payload: cartItem });
      return;
    }
    // Only hit the API when increasing, to verify stock
    if (quantity > qtyInCart) {
      setUpdating(true);
      try {
        const { data } = await axios.get(
          `${process.env.REACT_APP_PRODUCT_URL}/api/products/${product.id}`
        );
        if (data.countInStock < quantity) {
          window.alert("Sorry. Product is out of stock");
          return;
        }
      } finally {
        setUpdating(false);
      }
    }
    ctxDispatch({
      type: "CART_ADD_ITEM",
      payload: { ...(cartItem || product), quantity },
    });
  };

  return (
    <Card className="product-card">
      <div className="homeScreen-card-img-wrap">
        <Link to={`/product/${product.id}`} style={{ overflow: 'hidden', display: 'block' }}>
          <img src={product.image} alt={product.name} className="card-img-top homeScreen-card-img" />
        </Link>
        {qtyInCart > 0 ? (
          <div className="qty-stepper" role="group" aria-label={`Quantity of ${product.name}`}>
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => updateQuantity(qtyInCart - 1)}
              disabled={updating}
            >
              &minus;
            </button>
            <span>{qtyInCart}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => updateQuantity(qtyInCart + 1)}
              disabled={updating}
            >
              +
            </button>
          </div>
        ) : (
          <Button
            disabled={product.countInStock === 0 || updating}
            className="btn-add-pill"
            onClick={() => updateQuantity(1)}
          >
            {product.countInStock === 0 ? "Sold Out" : "Add"}
          </Button>
        )}
      </div>
      <Card.Body className="d-flex flex-column gap-2 p-3 pt-4">
        <Link to={`/product/${product.id}`} style={{ color: 'inherit' }}>
          <div className="homescreen-card-title">{product.name}</div>
        </Link>
        <Rating rating={product.rating} reviews={product.numReviews} />
        <div className="product-price mt-auto">&#x20B9; {product.price}</div>
      </Card.Body>
    </Card>
  );
}

export default Product;

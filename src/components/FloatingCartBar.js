import { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Store } from "../Store";

// Pages where the floating cart summary should appear (shopping pages only)
const SHOW_ON = [/^\/$/, /^\/search/, /^\/product\//];

export default function FloatingCartBar() {
  const { state } = useContext(Store);
  const { cartItems } = state.cart;
  const navigate = useNavigate();
  const { pathname } = useLocation();

  if (cartItems.length === 0 || !SHOW_ON.some((re) => re.test(pathname))) {
    return null;
  }

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const previews = cartItems.slice(-3).reverse();

  return (
    <button
      type="button"
      className="floating-cart-bar"
      onClick={() => navigate("/cart")}
      aria-label={`View cart: ${itemCount} items, total ${total.toFixed(2)} rupees`}
    >
      <span className="fcb-thumbs">
        {previews.map((item) => (
          <img key={item.id} src={item.image} alt="" />
        ))}
      </span>
      <span className="fcb-info">
        <span className="fcb-count">
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </span>
        <span className="fcb-total">&#x20B9; {total.toFixed(2)}</span>
      </span>
      <span className="fcb-cta">
        View cart <span aria-hidden="true">&rsaquo;</span>
      </span>
    </button>
  );
}

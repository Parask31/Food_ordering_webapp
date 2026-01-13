import Products from "./components/Products";
import img from "./assets/logo.jpg";
import { CartContext } from "./components/CartContext.jsx";
import { useContext, useState } from "react";
import CartSummary from "./components/CartSummary.jsx";

function App() {
  const [showCart, setShowCart] = useState(false);
  const { cart } = useContext(CartContext);
  return (
    <>
      <div id="main-header">
        <div id="title">
          <img src={img} />
          <h1>REACTFOOD</h1>
        </div>
        <button
          className="button"
          onClick={() => {
            setShowCart(true);
          }}
        >
          Cart({cart.length})
        </button>
      </div>

      <Products />
      {showCart && (
        <CartSummary onClose={() => setShowCart(false)} cart={cart} />
      )}
    </>
  );
}

export default App;

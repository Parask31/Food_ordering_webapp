import { useRef, useEffect, useState } from "react";
import { totalCartPrice } from "../util/Calculations";

export default function CartSummary({ onClose, cart }) {
  const dialogRef = useRef();

  const [currentView, setCurrentView] = useState("cart");
  useEffect(() => {
    dialogRef.current.showModal();
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    street: "",
    postalcode: "",
    city: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit() {
    console.log(cart);
    try {
      const response = await fetch("http://localhost:3000/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          order: {
            customer: {
              email: formData.email,
              name: formData.name,
              street: formData.street,
              city: formData.city,
              "postal-code": formData.postalcode,
            },
            items: cart,
          },
        }),
      });
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <dialog ref={dialogRef} className="modal">
      {currentView === "cart" ? (
        <>
          <div className="cart">
            <h2>Your Cart</h2>
            <ul>
              {cart.map((item) => (
                <li key={item.id} className="cart-item">
                  <span>{item.name}</span>
                  <span>{item.quantity}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="cart-total">{totalCartPrice(cart)}</div>
          <div className="modal-actions">
            <button onClick={onClose}>Close</button>
            <button
              className="button"
              onClick={() => setCurrentView("checkout")}
            >
              Go to Checkout
            </button>
          </div>
        </>
      ) : (
        <form onSubmit={handleSubmit}>
          <h2>Checkout</h2>
          <p>The total amount is {totalCartPrice(cart)}</p>
          <div className="control">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={formData.fullname}
              onChange={handleChange}
            />
            <label>Email id</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
            <label>Street</label>
            <textarea
              name="street"
              value={formData.street}
              onChange={handleChange}
            />
            <label>City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
            />
            <label>Postal code</label>
            <input
              type="text"
              name="postalcode"
              value={formData.postalcode}
              onChange={handleChange}
            />
          </div>
          <div className="modal-actions">
            <button onClick={() => setCurrentView("cart")}>Back</button>
            <button className="button">Submit</button>
          </div>
        </form>
      )}
    </dialog>
  );
}

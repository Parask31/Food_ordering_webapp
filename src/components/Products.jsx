import { useState, useEffect } from "react";
import { useContext } from "react";
import { CartContext } from "./CartContext";

export default function Products() {
  const [data, setData] = useState("");

  const { cart, addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("http://localhost:3000/meals").then((res) =>
        res.json()
      );
      // console.log(res);
      setData(res);
    };
    fetchData();
  }, []);

  return (
    <div>
      {data ? (
        <ul id="meals">
          {data.map((item) => (
            <li key={item.id} className="meal-item">
              <article>
                <img src={`http://localhost:3000/${item.image}`} />
                <h3>{item.name}</h3>
                <p className="meal-item-price">${item.price}</p>
                <p className="meal-item-description">{item.description}</p>
                <div className="meal-item-actions">
                  <button
                    className="button"
                    onClick={() => addToCart(item.id, item.name, item.price)}
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <p>Data is loading</p>
      )}
    </div>
  );
}

import React, { useState } from "react";

const EcommerceProductList = () => {
  const [products] = useState([
    { id: 1, name: "Product A", price: 100 },
    { id: 2, name: "Product B", price: 200 },
    { id: 3, name: "Product C", price: 300 },
  ]);
  const [cart, setCart] = useState([]);

  const addToCart = (product) => setCart([...cart, product]);

  const totalPrice = cart.reduce((acc, p) => acc + p.price, 0);

  return (
    <div className="project">
      <h3>Main Project 5: Ecommerce Product List</h3>
      <h4>Products:</h4>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - ${p.price}{" "}
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </li>
        ))}
      </ul>
      <h4>Cart:</h4>
      <ul>
        {cart.map((p, i) => (
          <li key={i}>{p.name} - ${p.price}</li>
        ))}
      </ul>
      <p>Total Price: ${totalPrice}</p>
    </div>
  );
};

export default EcommerceProductList;

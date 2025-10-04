import React from "react";

const PRODUCTS = [
  { id: 1, name: "Aloe Vera Gel", price: "$15", img: "https://i.pinimg.com/736x/db/b2/34/dbb23418c467c1dab36664e962d76cf7.jpg" },
  { id: 2, name: "Vitamin C Serum", price: "$25", img: "https://i.pinimg.com/736x/d8/be/b6/d8beb6e2a02575fc1e300c4dab1fc8f4.jpg" },
  { id: 3, name: "Hydrating Face Cream", price: "$30", img: "https://i.pinimg.com/736x/54/e9/82/54e982b7aac7e6a2916a381ef6619f68.jpg" },
];

function Products() {
  return (
    <section id="products" className="section">
      <h2>Our Bestsellers</h2>
      <div className="product-grid">
        {PRODUCTS.map((p) => (
          <div className="product-card" key={p.id}>
            <img src={p.img} alt={p.name} />
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <button className="btn">Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
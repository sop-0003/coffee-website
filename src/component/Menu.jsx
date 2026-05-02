import React, { useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
export default function Menu({ cart, setCart }) {
  const [coffees, setCoffees] = React.useState([]);

  useEffect(() => {
    axios.get("http://localhost:3003/coffee")
      .then((res) => setCoffees(res.data))
      .catch((err) => console.log("API Error:", err));
  }, []);

  function addToCart(coffee) {

  // Check if item already exists
  const exists = cart.some(item => item.id === coffee.id);

  if (exists) {
    alert("This item is already in your cart!");
    return;   // stop adding
  }

  // Add new item
  setCart([...cart, { ...coffee, qty: 1 }]);
}


  return (
    <section className="menu-section">
      <div className="myorder-section">
      <h2 className="title-center section-title">Order Menu</h2>
      <button className="button-simple">
        <Link to="/myorder">My Order ({cart.length})</Link>
      </button>
      <div className="marquee-style">
        <marquee width="100%" direction="left">
          Coffee is one of the most beloved beverages worldwide, but its journey from plant to cup is a meticulous and multi-stage process.
           Each step in the coffee production process influences the final flavor and quality. Here’s a closer look at how coffee is cultivated,
            processed, and prepared, with a special focus on sustainable coffee production in Africa, particularly Uganda.
        </marquee>
      </div>
      <div className="container-grid">
        {coffees.map((item) => (
          <div className="grid-item" key={item.id}>
            <div className="card-box">
              <img src={item.image} alt={item.name} className="card-img" />

              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <p className="card-desc">
                  {item.description.substring(0, 60)}...
                </p>

                <div className="row-space">
                  <span className="price">${item.price}</span>

                  <button
                    className="button-dark"
                    onClick={() => addToCart(item)}
                  >
                    Add Order
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}

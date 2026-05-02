import React from "react";
import { useState } from "react";
export default function Myorder({ cart, setCart }) {
const [showPanel, setShowPanel] = useState(false);

  // Increase quantity
  const increaseQty = (id) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  // Decrease quantity (but not below 1)
  const decreaseQty = (id) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 }
          : item
      )
    );
  };

  // Remove item
  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // Total price
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  
  return (
    <section className="gallery-section">
      <div className="myorder-section">
      <div className="section-title">
        <h2>My Order</h2>
      </div>

      <div className="order-table-wrapper myorder">
        <table className="order-table">
          <thead>
            <tr>
              <th>#</th>
              <th>ID</th>
              <th>Name</th>
              <th>Qty</th>
              <th>Amount</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {cart.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-row">
                  No items added
                </td>
              </tr>
            ) : (
              cart.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.id}</td>
                  <td>{item.name}</td>

                  {/* QTY CELL */}
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <button
                        onClick={() => decreaseQty(item.id)}
                        style={{
                          padding: "2px 5px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                          cursor: "pointer",
                          background: "red",
                        }}
                      >
                        -
                      </button>

                      <span>{item.qty}</span>

                      <button
                        onClick={() => increaseQty(item.id)}
                        style={{
                          padding: "2px 5px",
                          border: "1px solid #ccc",
                          borderRadius: "4px",
                          cursor: "pointer",
                          background: "green",
                        }}
                      >
                        +
                      </button>
                    </div>
                  </td>

                  <td>${(item.price * item.qty).toFixed(2)}</td>

                  {/* Delete Button */}
                  <td>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      style={{
                        background: "red",
                        color: "white",
                        border: "none",
                        padding: "5px 10px",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="order-total">
        <h3>Total Price</h3>
        <span>${totalPrice.toFixed(2)}</span>
      </div>

      
      <div className="start-order-container">
        <button className="start-order-btn"
          onClick={() => setShowPanel(true)}
          style={{ padding: "8px 16px", cursor: "pointer" }}
        >
          Start Order
        </button>
      </div>

      {/* ======= Simple QR Panel ======= */}
      {showPanel && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.4)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 999,
    }}
  >
    <div
      style={{
        background: "#fff",
        padding: "20px 30px",
        borderRadius: "10px",
        textAlign: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      }}
    >
      <h3 style={{ marginBottom: "15px" }}>Scan QR to Pay</h3>
      <img
        src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Payment"
        alt="QR Code"
        style={{ marginBottom: "20px" }}
      />
      <br />
      <button
        onClick={() => setShowPanel(false)}
        style={{
          padding: "8px 16px",
          background: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Close
      </button>
      
    </div>
    
  </div>
)}
    </div>
    </section>
  );
}



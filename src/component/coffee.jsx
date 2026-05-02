import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import JavascriptLogic from "./JavascriptLogical";
import Home from "./Home";
import Menu from "./Menu";
import About from "./About";
import Contact from "./Contact";
import Myorder from "./Myorder";
import Gal_Tes from "./Gal_Tes";

export default function Coffee() {
  var getVal = localStorage.getItem('USER');
  const [cart, setCart] = useState([]);
  function logout() {
    localStorage.clear();
    window.location.href = "/";
  }
  return (
    <BrowserRouter>
    <JavascriptLogic/>
      <header>
        <nav className="navbar">
          <Link to="/" className="nav-logo">
            <h2 className="logo-text">☕ Coffee</h2>
          </Link>

          <nav>
            <button id="menu-close-button" className="fas fa-times"></button>
            <ul className="nav-menu">
              <li className="nav-item"><Link to="/" className="nav-link">Home</Link></li>
              <li className="nav-item"><Link to="/menu" className="nav-link">Menu</Link></li>
              <li className="nav-item">
                <Link to="/myorder" className="nav-link">
                  My Order
                </Link>
              </li>
              <li className="nav-item"><Link to="/about" className="nav-link">About</Link></li>
              <li className="nav-item"><Link to="/gal_tes" className="nav-link">Testimonials</Link></li>
              <li className="nav-item"><Link to="/contact" className="nav-link">Contact</Link></li>
              <li className="nav-item">
                <p align="right" style={{textDecoration:"none",color: "yellow"}}>
                    Login as: {getVal} || <a href='#' onClick={logout} style={{textDecoration:"none",color: "yellow"}}>Sign Out</a>
                </p>
            </li>
            </ul>
          </nav>

          <button id="menu-open-button" className="fas fa-bars"></button>
        </nav>
      </header>

      <main>
        <Routes>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="menu" element={<Menu cart={cart} setCart={setCart} />} />
          <Route path="myorder" element={<Myorder cart={cart} setCart={setCart}/>} />
          <Route path="gal_tes" element={<Gal_Tes />} />
          <Route path="contact" element={<Contact />} />
        </Routes>

        <footer className="footer-section">
          <div className="section-content">
            <p className="copyright-text">© 2024 Coffee Shop</p>

            <div className="social-link-list">
              <a href="#" className="social-link"><i className="fa-brands fa-facebook"></i></a>
              <a href="#" className="social-link"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" className="social-link"><i className="fa-brands fa-x-twitter"></i></a>
            </div>

            <p className="policy-text">
              <a href="#" className="policy-link">Privacy policy</a>
              <span className="separator">•</span>
              <a href="#" className="policy-link">Refund policy</a>
            </p>
          </div>
        </footer>
      </main>
    </BrowserRouter>
  );
}

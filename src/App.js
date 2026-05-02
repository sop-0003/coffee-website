import logo from './logo.svg';
import { useState } from 'react';
import { useEffect } from 'react';
import './App.css';
import Coffee from './component/coffee';
import "./component/style.css";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import Register from './backand/Register';
import Login from './backand/Login';
function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showRegister, setShowRegister] = useState(false);
  useEffect(() => {
    const user = localStorage.getItem('USER');
    if (user) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  // Called by Login or Register when login/register succeeds
  const handleLoginSuccess = (user) => {
    localStorage.setItem('USER', user);
    setIsLoggedIn(true);
    setShowRegister(false);
  };

  // Called when user wants to go to register page
  const showRegisterPage = () => {
    setShowRegister(true);
  };

  // Called from Register to go back to login view
  const showLoginPage = () => {
    setShowRegister(false);
  };

  if (isLoggedIn) {
    return <Coffee />;
  }

  return (
    <div>
      {showRegister ? (
        <Register onRegisterSuccess={handleLoginSuccess} onShowLogin={showLoginPage} />
      ) : (
        <Login onLoginSuccess={handleLoginSuccess} onShowRegister={showRegisterPage} />
      )}
    </div>
  );

}

export default App;

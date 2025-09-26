import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Cart from "./components/Cart";
import RegisterPage from "./components/RegisterPage";
import LoginPage from "./components/LoginPage";

const App = () => {
  // Toggle which page to show for demonstration: 'home' | 'cart' | 'register' | 'login'
  const page = "home"; // change this to 'cart' or 'register' or 'login' as needed
  return (
    <div>
      <Navbar />
      <div className="container my-4">
        {page === "home" && <Home />}
        {page === "cart" && <Cart />}
        {page === "register" && <RegisterPage />}
        {page === "login" && <LoginPage />}
      </div>
      <Footer />
    </div>
  );
};

export default App;

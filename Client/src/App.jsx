import React from 'react';
import './App.css';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';
import Menu from './components/Menu/Menu';
import AboutUs from './components/AboutUs/AboutUs';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import ScrollToTop from './ScrollToTop'; 
import Cart from './components/Cart/Cart';
import Login from './components/Login/Login';
import SignUp from './components/SignIn/SignUp';

const App = () => {
  const location = useLocation();

  // Authentication pages where Navbar and Footer should be hidden
  const hideLayoutRoutes = [ '/signup', '/login'];
  const isAuthPage = hideLayoutRoutes.includes(location.pathname);

  return (
    <div className="app-wrapper">
      <ScrollToTop />

      {!isAuthPage && <Navbar/>}

      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>

      {!isAuthPage && <Footer />}
    </div>
  );
};

export default App;

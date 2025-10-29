import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import '../Pages/navbar.css';

const Navbar = () => {
  const { items } = useSelector(state => state.cart);
  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">Home</Link>
      <Link to="/cart" className="nav-cart">
        Cart <span className="cart-count">({items.length})</span>
      </Link>
    </nav>
  );
};

export default Navbar;

import React from 'react';
import './Header.css'
import logo from "../images/logo.png";
import searchIcon from "../images/search-icon.png";
 import cartIcon from "../images/cart.png";
export default function Header() {
  return (
    <header>
      <div className="head1">
        <img src={logo} alt="Apple Logo" />
      </div>

      <div className="middletxt">
        <a href="#">mac</a>
        <a href="#">iphone</a>
        <a href="#">tv</a>
        <a href="#">watch</a>
        <a href="#">apple</a>
        <a href="#">card</a>
        <a href="#">ipad</a>
      </div>

      <div className="twoimg">
        <img src={searchIcon} alt="Search Icon" />
      </div>

      <div className="cart">
        <img src={cartIcon} alt="Cart Icon" />
      </div>
    </header> 
  );
}

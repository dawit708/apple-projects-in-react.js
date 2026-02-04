import React from 'react';
import './Iphone11.css';
import myimage from '../images/iphone11-pro-bg.jpg'; 

export default function Iphone11() {
  return (
    <div className="iphone-wrapper">
      <div 
        className="iphone11" 
        style={{ backgroundImage: `url(${myimage})` }}
      >
        <div className="content">
            <h1>iPhone 11 Pro</h1>
            <h2>Pro cameras. Pro display. Pro performance.</h2>
            <h3>From $999 or $41.62/mo. before trade-in.</h3>
            <div className="cta-links">
                <a href="#">Learn more &gt;</a>
                <a href="#">Buy &gt;</a>
            </div>
        </div>
      </div>
    </div>
  )
}
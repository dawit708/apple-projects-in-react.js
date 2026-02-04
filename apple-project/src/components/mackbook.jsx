import React from 'react';
import './Mackbook.css'
import mac from '../images/mac.jpg'; 
export default function Mackbook() {
  return (
    <section className="macbook-hero">
      <div className="macbook-content">
        <h1>MacBook Pro</h1>
        <p>The best for the brightest.</p>
        <div className="links">
          <a href="#">Learn more &gt;</a>
          <a href="#">Buy &gt;</a>
        </div>
      </div>
      <div className="macbook-img-container">
        <img src={mac} alt="MacBook Pro" />
      </div>
    </section>
  );
}
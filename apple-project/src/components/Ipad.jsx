
import React from 'react';
import './Ipad.css';
import imgpad from '../images/new-ipad.jpg';
import maclaptop from '../images/mac-laptop.jpg';

export default function Ipad() {
  return (
    <section className="apple-grid-container">
      <div className="grid-wrapper">
        
        {/* MacBook Pro Section */}
        <div className="grid-item mac-section">
          <div className="item-content">
            <h1>MacBook Pro</h1>
            <p className="description">The best for the brightest.</p>
            <div className="links">
              <a href="#">Learn more &gt;</a>
              <a href="#">Buy &gt;</a>
            </div>
          </div>
          <div className="item-image">
            <img src={maclaptop} alt="MacBook Pro" />
          </div>
        </div>

        {/* iPad Section */}
        <div className="grid-item ipad-section">
          <div className="item-content">
            <h1>iPad</h1>
            <p className="description">Like a computer. Unlike any computer.</p>
            <div className="links">
              <a href="#">Learn more &gt;</a>
              <a href="#">Buy &gt;</a>
            </div>
          </div>
          <div className="item-image">
            <img src={imgpad} alt="New iPad" />
          </div>
        </div>

      </div>
    </section>
  );
}
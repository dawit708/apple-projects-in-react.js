
import React from 'react';
import './Servantes.css';
import tvLogo from '../images/apple-tv-logo.png';
import ipadLogo from '../images/new-ipad-logo.png';
import airpodsImg from '../images/air-pods.jpg';

export default function Servants() {
  return (
    <section className="apple-grid-layout">
      <div className="inner-grid">
        
        <div className="grid-box tv-section">
          <div className="box-content">
            <img src={tvLogo} className="brand-logo-small" alt="Apple TV" />
            <img src={ipadLogo} className="promo-logo" alt="New iPad" />
            <div className="cta-links">
              <a href="#">Learn more &gt;</a>
              <a href="#">Buy &gt;</a>
            </div>
          </div>
        </div>
        <div className="grid-box airpods-section">
          <div className="box-content">
            <h2 className="product-name">AirPods Pro</h2>
            <p className="product-tagline">Magic like you’ve never heard.</p>
            <div className="cta-links">
              <a href="#">Learn more &gt;</a>
              <a href="#">Buy &gt;</a>
            </div>
          </div>
          <div className="bottom-image-wrap">
             <img src={airpodsImg} alt="AirPods Pro" />
          </div>
        </div>

      </div>
    </section>
  );
}

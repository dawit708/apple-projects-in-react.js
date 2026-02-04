
import React from 'react';
import './Watch.css';
import watchLogo from '../images/watch-series5-logo.png';
import cardLogo from '../images/apple-card-logo.png';
import cardImg from '../images/apple-card.jpg';
import watchImg from '../images/logo.jpg';

export default function Watch() {
  return (
    <section className="apple-grid">
      {/* Container for the two side-by-side boxes */}
      <div className="two-column-wrapper">
        
        {/* Watch Box */}
        <div className="grid-item watch-box">
          <div className="text-content">
            <img src={watchLogo} className="brand-logo" alt="Watch Logo" />
            <h2>With the news always on <br /> Retina display</h2>
            <p>You’ve never seen a watch like this.</p>
            <div className="cta-links">
              <a href="#">Learn more &gt;</a>
              <a href="#">Buy &gt;</a>
            </div>
          </div>
          <div className="product-image-bottom">
            <img src={watchImg} alt="Apple Watch Series 5" />
          </div>
        </div>

        {/* Card Box */}
        <div className="grid-item card-box">
          <div className="text-content">
            <img src={cardLogo} className="brand-logo card-logo" alt="Apple Card Logo" />
            <h2>Get 3% Daily Cash back on purchases <br /> from Apple using Apple Card.</h2>
            <div className="cta-links">
              <a href="#">Learn more &gt;</a>
              <a href="#">Buy &gt;</a>
            </div>
          </div>
          <div className="product-image-bottom">
            <img src={cardImg} alt="Apple Card" />
          </div>
        </div>

      </div>
    </section>
  );
}
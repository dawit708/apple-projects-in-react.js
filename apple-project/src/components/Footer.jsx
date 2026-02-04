import React from 'react';
import './Footer.css'
export default function Footer() {
  return (
    <div className="footer-wrapper">
      <footer className="text_desc">
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing Placeat modi labore
          incidunt nesciunt molestiae maiores quisquam voluptates quibusdam
          accusamus praesentium voluptatem aspernatur doloribus nemo dolorum optio
          corrupti natus alias asperiores.
        </p> 
        <br />

        <div className="fivetext">
          <div className="text1">
            <h3>Shop and Learn</h3>
            <a href="#">Home</a><br />
            <a href="#">TV</a><br />
            <a href="#">iPad</a><br />
            <a href="#">AirPods</a><br />
            <a href="#">Cart</a><br />
          </div>

          <div className="text2">
            <h3>Service</h3>
            <a href="#">Apple Mac</a><br />
            <a href="#">Apple Name</a><br />
            <a href="#">About Service</a><br />
            <a href="#">Apple Casts</a><br />
          </div>

          <div className="text3">
            <h3>Apple Store</h3>
            <a href="#">App Info</a><br />
            <a href="#">App Apple Place</a><br />
            <a href="#">App Like</a><br />
            <a href="#">Stored Apple</a><br />
          </div>

          <div className="text4">
            <h3>For Business</h3>
            <a href="#">Apple for Business</a><br />
            <h3>For Education</h3>
            <a href="#">Apple for Education</a><br />
          </div>

          <div className="text5">
            <h3>Healthcare</h3>
            <a href="#">Apple for Healthcare</a><br />
            <h3>Values</h3>
            <a href="#">Accessibility</a><br />
            <a href="#">Environment</a><br />
            <a href="#">Privacy</a><br />
          </div>
        </div>

        <div className="dawit">
          <p>Developed by Dawit Tsigie</p>
          <p>All rights reserved. Copyright © 2026</p>
        </div>
      </footer>
    </div>
  );
}
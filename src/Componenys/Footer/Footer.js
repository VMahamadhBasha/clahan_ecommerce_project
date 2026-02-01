import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="col">
          <h4 className="title">About</h4>
          <ul>
            <li className="link">About Me</li>
            <li className="link">Team</li>
            <li className="link">Careers</li>
            <li className="link">Blog</li>
          </ul>
        </div>

        <div className="col">
          <h4 className="title">Connect</h4>
          <ul>
            <li className="link">Facebook</li>
            <li className="link">Twitter</li>
            <li className="link">Instagram</li>
          </ul>
        </div>

        <div className="col">
          <h4 className="title">Sell</h4>
          <ul>
            <li className="link">Sell Products</li>
            <li className="link">Affiliates</li>
            <li className="link">Fulfillment</li>
            <li className="link">Advertise</li>
          </ul>
        </div>

        <div className="col">
          <h4 className="title">Support</h4>
          <ul>
            <li className="link">Account</li>
            <li className="link">Orders</li>
            <li className="link">Returns</li>
            <li className="link">Help Center</li>
          </ul>
        </div>
      </div>

      <div className="footer-note">
        <small>© {new Date().getFullYear()} Me — All rights reserved.</small>
      </div>
    </footer>
  );
}

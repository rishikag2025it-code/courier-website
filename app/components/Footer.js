"use client";

import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">

      {/* TOP FOOTER */}

      <div className="footer-top">

        <div className="footer-brand">
          <h2>
            TRANS<span>IT</span>
          </h2>

          <p>
            Delivering more than packages.
            We deliver trust, speed and reliability
            to every destination.
          </p>

          
        </div>

        {/* QUICK LINKS */}

        <div className="footer-column">
          <h3>EXPLORE</h3>
          <a href="#">Home</a>
          <a href="#journey">Journey</a>
          <a href="#global">Global Network</a>
          <a href="#contact">Contact</a>
        </div>

        {/* SERVICES */}

        <div className="footer-column">
          <h3>OUR SERVICES</h3>
          <a href="#services">Express Delivery</a>
          <a href="#services">International Shipping</a>
          <a href="#services">Cargo Transportation</a>
          <a href="#services">Warehousing</a>
          <a href="#services">Supply Chain</a>
        </div>

        {/* CONTACT */}

        <div className="footer-column footer-contact">
          <h3>GET IN TOUCH</h3>

          <p>
            <MapPin size={17} />
            Chennai, Tamil Nadu, India
          </p>

          <p>
            <Phone size={17} />
            +91 98765 43210
          </p>

          <p>
            <Mail size={17} />
            support@transit.com
          </p>
        </div>

      </div>

      {/* LARGE FOOTER TEXT */}

      <div className="footer-big-text">
        <h1>
          DELIVERING <span>BEYOND.</span>
        </h1>
      </div>

      {/* BOTTOM FOOTER */}

      <div className="footer-bottom">

        <p>© 2026 TRANSIT. All Rights Reserved.</p>

        <div className="footer-bottom-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
        </div>

        <a href="#" className="back-top">
          BACK TO TOP <ArrowUpRight size={16} />
        </a>

      </div>

    </footer>
  );
}
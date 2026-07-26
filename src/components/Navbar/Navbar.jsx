import "./Navbar.css";
import Logo from "../../assets/logos/echelon-icon.png";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {

  const location = useLocation();
  const [activeSection, setActiveSection] = useState("");
useEffect(() => {

    // Domains page
    if (location.pathname === "/domains") {
        setActiveSection("domains");
        return;
    }

    // Home page
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    setActiveSection(entry.target.id);

                }

            });

        },

        {

            threshold: 0.55

        }

    );

    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();

}, [location.pathname]);

  return (
    <nav className="navbar">

      <div className="nav-brand">

        <img src={Logo} alt="ECHELON" />

        <div className="brand-text">

          <h2>ECHELON</h2>

          <p>HARDWARE HACKATHON</p>

          <span>36 HOURS OF INNOVATION</span>

        </div>

      </div>

      <ul className="nav-links">

        <li className={activeSection === "home" ? "active" : ""}>

          <Link
            to="/"
            onClick={() => window.scrollTo({
            top: 0,
            behavior: "smooth"
            })}
           >
            Home
          </Link>

        </li>

        <li className={activeSection==="about" ? "active" : ""}>
          <Link to="/#about">About</Link>
        </li>

        <li
    className={
        location.pathname.startsWith("/domains")
            ? "active"
            : ""
    }
>
    <Link to="/domains">
      Domains <span className="dropdown-arrow">▼</span>
    </Link>
</li>

        <li className={activeSection==="prizes" ? "active" : ""}>
          <Link to="/#prizes">
             Prizes
          </Link>
        </li>

        <li className={activeSection==="schedule" ? "active" : ""}>
          <a href="#schedule">Schedule</a>
        </li>

        <li className="updates">

    Updates ▾

    <div className="updates-menu">

        <p> - Registrations are LIVE from 3rd AUG 2026</p>

        <p> - Early Bird ends on 27th AUG</p>

        <p> - Prize Pool ₹1,00,000+</p>

        <p> - Workshop Coming Soon</p>

    </div>

</li>
        <li>Sponsors</li>
        <li>FAQ</li>
        <li>Contact</li>

      </ul>

      <button className="nav-btn">

        REGISTER NOW

      </button>

    </nav>
  );
}
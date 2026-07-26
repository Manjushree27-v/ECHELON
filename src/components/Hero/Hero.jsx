import "./Hero.css";
import Logo from "../../assets/logos/echelon-name.png";

export default function Hero() {

    return (

        <section id="home" className="hero">

            <div className="hero-content">

                <img
                    src={Logo}
                    alt="ECHELON Logo"
                    className="hero-logo"
                />

                <h3>36 HOURS TO BUILD THE FUTURE</h3>

                <p className="hero-description">

                <h4>The National level hardware innovation challenge.</h4>


                Build. Prototype. Innovate.

                </p>


                <p className="hero-date">
                    24 • 25 • 26 September 2026
                </p>

                <p className="hero-location">
                    Dr. Ambedkar Institute of Technology • Bengaluru
                </p>

                <div className="hero-buttons">

                    <button className="primary-btn">
                        REGISTER NOW
                    </button>

                    <button className="secondary-btn">
                        EXPLORE
                    </button>

                </div>

            </div>

        </section>

    );

}
import "./About.css";

export default function About() {

    return (

        <section id="about" className="about">

            <div className="about-content">

                <p className="section-tag">
                    ABOUT ECHELON
                </p>

                <h2>
                    HARDWARE.
                    <br />
                    INNOVATION.
                    <br />
                    WITHOUT LIMITS.
                </h2>

                <p className="about-description">

                    ECHELON is a National Level 36-hour Hardware Innovation Challenge
                    where India's brightest engineers, innovators and creators converge 
                    to transform bold ideas into working prototypes. 
                    From Embedded Systems and IoT to Robotics and AI, participants 
                    build the next generation of intelligent hardware while competing, 
                    collaborating and pushing the limits of innovation.

                </p>

                <div className="about-cards">

                    <div className="about-card">

                        <h3>36 HOURS</h3>

                        <p>
                            Build, prototype and innovate
                            continuously.
                        </p>

                    </div>

                    <div className="about-card">

                        <h3>MENTORSHIP</h3>

                        <p>
                            Learn from industry experts
                            throughout the event.
                        </p>

                    </div>

                    <div className="about-card">

                        <h3>NETWORKING</h3>

                        <p>
                            Connect with brilliant minds,
                            Industry experts and companies.
                        </p>

                    </div>

                    <div className="about-card">

                        <h3>BUILD MODELS</h3>

                        <p>
                            Embedded Systems, IoT,
                            Robotics, AI, VLSI and Communication Systems.
                        </p>

                    </div>

                </div>

            </div>

        </section>

    );

}
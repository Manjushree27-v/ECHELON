import "./Defence.css";

import Navbar from "../../../components/Navbar/Navbar";
import Layout from "../../../components/Layout/Layout";
import { Link } from "react-router-dom";

import DefenceBg from "../../../assets/domains/defence.png";

export default function Defence() {

    return (

        <Layout>

            <section className="defence">

                {/* HERO */}

                <div className="defence-hero">

                    <img
                        src={DefenceBg}
                        alt="Defence & Aerospace"
                    />

                    <div className="defence-overlay">

                        <p className="defence-tag">
                            DOMAIN
                        </p>

                        <h1>
                            Defence & Aerospace
                        </h1>

                        <p className="defence-subtitle">

                            Engineering intelligent defence systems, autonomous platforms,
                            and next-generation aerospace technologies.
                        </p>

                    </div>

                </div>


                {/* CONTENT */}

                <div className="defence-content">

    <h2 className="section-title">

        OVERVIEW

    </h2>

    <p className="section-text">

        The Defence & Aerospace domain focuses on developing advanced technologies that 
        enhance national security, autonomous operations, space exploration, and mission-critical 
        systems. Participants are encouraged to design innovative solutions that address real-world 
        challenges in defence, aviation, surveillance, navigation, secure communication, and intelligent 
        autonomous platforms.

    </p>

    <p className="section-text">

       This domain provides an opportunity to explore cutting-edge engineering in unmanned systems, 
       defence electronics, robotics, and AI-driven decision-making. Solutions should emphasize reliability, 
       efficiency, safety, and technological innovation while addressing practical challenges in defence and 
       aerospace applications.

    </p>

    <div className="section-divider"></div>

    <h2 className="section-title">

        FOCUS AREAS

    </h2>

    <div className="focus-grid">

        <div className="focus-item">Unmanned Aerial Vehicles (UAVs)</div>

<div className="focus-item">Autonomous Ground & Marine Systems</div>

<div className="focus-item">Defence Electronics</div>

<div className="focus-item">Secure Military Communication</div>

<div className="focus-item">Navigation, Guidance & Control Systems</div>

<div className="focus-item">Radar & Surveillance Systems</div>

<div className="focus-item">Remote Sensing</div>

<div className="focus-item">Mission Planning & Decision Support Systems</div>

<div className="focus-item">Autonomous Robotics</div>

<div className="focus-item">AI for Defence Applications</div>

<div className="focus-item">Electronic Warfare Technologies</div>

<div className="focus-item">Disaster Response & Emergency Operations</div>

    </div>

    <div className="section-divider"></div>

    <h2 className="section-title">
        RECOMMENDED TECHNOLOGIES
    </h2>

    <div className="focus-grid">

<div className="focus-item">Pixhawk Flight Controller</div>

<div className="focus-item">ROS (Robot Operating System)</div>

<div className="focus-item">NVIDIA Jetson</div>

<div className="focus-item">Raspberry Pi</div>

<div className="focus-item">STM32</div>

<div className="focus-item">ESP32</div>

<div className="focus-item">Arduino UNO</div>

<div className="focus-item">GPS & GNSS Modules</div>

<div className="focus-item">LiDAR</div>

<div className="focus-item">Computer Vision</div>

<div className="focus-item">Artificial Intelligence</div>

<div className="focus-item">Machine Learning</div>

<div className="focus-item">Embedded Systems</div>

<div className="focus-item">Wireless Communication</div>

<div className="focus-item">LoRa</div>

<div className="focus-item">Sensor Fusion</div>

<div className="focus-item">Drone Simulation Platforms</div>

</div>

    <div className="section-divider"></div>


    <h2 className="section-title">
        VISION
    </h2>

    <p className="section-text">

       Empower the next generation of engineers to develop intelligent, autonomous, 
       and mission-critical technologies that contribute to defence capabilities, aerospace 
       innovation, disaster management, and national technological advancement through 
       interdisciplinary engineering solutions.

    </p>

    <div className="section-divider"></div>

    <div className="register-section">

    <h2>
        READY TO ENGINEER THE FUTURE OF DEFENCE?
    </h2>

    <p>
        Build autonomous, intelligent and mission-critical defence technologies 
        that can shape the future of aerospace and national security.
    </p>

    <Link
    to="/register?domain=defence"
    className="register-btn"
>

    REGISTER IN THIS DOMAIN →

    </Link>

</div>

</div>

            </section>

        </Layout>

    );

}
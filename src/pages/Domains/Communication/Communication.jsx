import "./Communication.css";

import Navbar from "../../../components/Navbar/Navbar";
import Layout from "../../../components/Layout/Layout";
import { Link } from "react-router-dom";

import CommunicationBg from "../../../assets/domains/communication-bg.png";

export default function Communication() {

    return (

        <Layout>

            <section className="communication">

                {/* HERO */}

                <div className="communication-hero">

                    <img
                        src={CommunicationBg}
                        alt="Communication Engineering"
                    />

                    <div className="communication-overlay">

                        <p className="communication-tag">
                            DOMAIN
                        </p>

                        <h1>
                            Communication Technologies
                        </h1>

                        <p className="communication-subtitle">

                            Connecting devices, satellites, people and intelligent systems 
                            through next-generation communication technologies.

                        </p>

                    </div>

                </div>


                {/* CONTENT */}

                <div className="communication-content">

    <h2 className="section-title">

        OVERVIEW

    </h2>

    <p className="section-text">

        Communication Engineering focuses on developing the next generation of reliable,
        secure, and intelligent communication systems that connect people, devices,
        industries, and critical infrastructure. Participants are invited to design
        innovative solutions in wireless communication, optical networks, satellite
        systems, RF technologies, embedded communication, and future communication
        architectures that address real-world challenges.

    </p>

    <p className="section-text">
        Whether it's enabling
        ultra-fast connectivity, improving communication reliability, or building
        intelligent communication hardware, this domain encourages solutions that
        shape the future of global connectivity.
    </p>

    <div className="section-divider"></div>

    <h2 className="section-title">

        FOCUS AREAS

    </h2>

    <div className="focus-grid">

        <div className="focus-item">Internet of Things (IoT) Communication</div>

        <div className="focus-item">Embedded Communication Systems</div>

        <div className="focus-item">Signal Processing</div>

        <div className="focus-item">Communication Network Security</div>

        <div className="focus-item">Low-Power Communication Technologies</div>

        <div className="focus-item">Software Defined Radio (SDR)</div>

        <div className="focus-item">Optical Fiber Communication</div>

        <div className="focus-item">Photonics & Optical Systems</div>

        <div className="focus-item">Antenna Design & Optimization</div>

    </div>

    <div className="section-divider"></div>

    <h2 className="section-title">
        RECOMMENDED TECHNOLOGIES
    </h2>

    <div className="focus-grid">

<div className="focus-item">ESP32 / STM32</div>

<div className="focus-item">Raspberry Pi</div>

<div className="focus-item">LoRa</div>

<div className="focus-item">ZigBee</div>

<div className="focus-item">Wi-Fi</div>

<div className="focus-item">Bluetooth Low Energy (BLE)</div>

<div className="focus-item">SDR Platforms</div>

<div className="focus-item">MATLAB</div>

<div className="focus-item">GNU Radio</div>

<div className="focus-item">RF Modules</div>

<div className="focus-item">Fiber Optics</div>

<div className="focus-item">AI & Machine Learning</div>

<div className="focus-item">Embedded Systems</div>

</div>

    <div className="section-divider"></div>


    <h2 className="section-title">
        VISION
    </h2>

    <p className="section-text">

        To inspire the development of next-generation communication
        technologies that enable seamless, secure, and intelligent
        connectivity across industries, communities, and critical
        infrastructure.

    </p>

    <p className="section-text">

        This domain aims to empower participants to design innovative
        communication solutions that advance wireless networks, optical
        communication, satellite systems, IoT connectivity and emerging
        communication paradigms, contributing to a smarter, more connected
        and technologically advanced future.

    </p>

    <div className="section-divider"></div>

    <div className="register-section">

    <h2>
        READY TO BUILD THE FUTURE OF CONNECTIVITY?
    </h2>

    <p>
        Transform your communication idea into a real-world prototype and
        compete with the brightest hardware innovators from across India.
    </p>

    <Link
    to="/register?domain=communication"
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
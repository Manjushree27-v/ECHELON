import "./Healthcare.css";

import Navbar from "../../../components/Navbar/Navbar";
import Layout from "../../../components/Layout/Layout";
import { Link } from "react-router-dom";

import HealthcareBg from "../../../assets/domains/healthcare.png";

export default function Healthcare() {

    return (

        <Layout>

            <section className="healthcare">

                {/* HERO */}

                <div className="healthcare-hero">

                    <img
                        src={HealthcareBg}
                        alt="Healthcare Technologies"
                    />

                    <div className="healthcare-overlay">

                        <p className="healthcare-tag">
                            DOMAIN
                        </p>

                        <h1>
                            Healthcare Technologies
                        </h1>

                        <p className="healthcare-subtitle">

                            Engineering innovative healthcare technologies that improve lives,
                            patient care and medical systems.
                        </p>

                    </div>

                </div>


                {/* CONTENT */}

                <div className="healthcare-content">

    <h2 className="section-title">

        OVERVIEW

    </h2>

    <p className="section-text">

        The Healthcare Technologies domain focuses on developing innovative engineering solutions 
        that improve healthcare delivery, patient safety, disease prevention, and overall quality 
        of life. Participants are encouraged to integrate electronics, embedded systems, artificial 
        intelligence, IoT, communication technologies, biomedical engineering, and data analytics to 
        address real-world healthcare challenges.

    </p>

    <p className="section-text">

       This domain aims to inspire the development of accessible, affordable, and intelligent 
       healthcare systems that support clinicians, patients, caregivers, and public health organizations. 
       Solutions should prioritize innovation, reliability, scalability, and societal impact while 
       addressing current and future healthcare needs.
    </p>

    <div className="section-divider"></div>

    <h2 className="section-title">

        FOCUS AREAS

    </h2>

    <div className="focus-grid">

        <div className="focus-item">Medical Electronics</div>

<div className="focus-item">Biomedical Instrumentation</div>

<div className="focus-item">Wearable Health Monitoring Systems</div>

<div className="focus-item">Internet of Medical Things (IoMT)</div>

<div className="focus-item">Remote Patient Monitoring</div>

<div className="focus-item">Smart Diagnostic Systems</div>

<div className="focus-item">Artificial Intelligence in Healthcare</div>

<div className="focus-item">Medical Imaging & Image Analysis</div>

<div className="focus-item">Digital Health & Telemedicine</div>

<div className="focus-item">Rehabilitation & Assistive Technologies</div>

<div className="focus-item">Healthcare Robotics</div>

<div className="focus-item">Smart Prosthetics & Orthotics</div>

<div className="focus-item">Healthcare Data Analytics</div>

<div className="focus-item">Emergency Response Systems</div>

<div className="focus-item">Preventive Healthcare Technologies</div>

    </div>

    <div className="section-divider"></div>

    <h2 className="section-title">
        RECOMMENDED TECHNOLOGIES
    </h2>

    <div className="focus-grid">

<div className="focus-item">ESP32</div>

<div className="focus-item">STM32</div>

<div className="focus-item">Arduino UNO</div>

<div className="focus-item">Raspberry Pi</div>

<div className="focus-item">IoT Platforms</div>

<div className="focus-item">Bluetooth Low Energy (BLE)</div>

<div className="focus-item">Wi-Fi</div>

<div className="focus-item">Python</div>

<div className="focus-item">TensorFlow</div>

<div className="focus-item">PyTorch</div>

<div className="focus-item">OpenCV</div>

<div className="focus-item">Embedded Systems</div>

<div className="focus-item">Biomedical Sensors</div>

<div className="focus-item">Cloud Computing</div>

<div className="focus-item">Mobile Application Development</div>

</div>

    <div className="section-divider"></div>


    <h2 className="section-title">
        VISION
    </h2>

    <p className="section-text">

       To empower innovators to create intelligent, affordable, and technology-driven healthcare 
       solutions that improve patient outcomes, strengthen healthcare systems, and contribute to a 
       healthier and more sustainable future through engineering excellence and interdisciplinary collaboration.

    </p>

    <div className="section-divider"></div>

    <div className="register-section">

    <h2>
        READY TO REVOLUTIONIZE HEALTHCARE?
    </h2>

    <p>
        Build technologies that save lives, improve healthcare accessibility, and shape the future of modern medicine.
    </p>

    <Link
    to="/register?domain=healthcare"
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
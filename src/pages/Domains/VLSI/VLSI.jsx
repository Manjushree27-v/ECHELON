import "./VLSI.css";

import Navbar from "../../../components/Navbar/Navbar";
import Layout from "../../../components/Layout/Layout";
import { Link } from "react-router-dom";

import VLSIBg from "../../../assets/domains/vlsi.png";

export default function VLSI() {

    return (

        <Layout>

            <section className="vlsi">

                {/* HERO */}

                <div className="vlsi-hero">

                    <img
                        src={VLSIBg}
                        alt="VLSI & Hardware Systems"
                    />

                    <div className="vlsi-overlay">

                        <p className="vlsi-tag">
                            DOMAIN
                        </p>

                        <h1>
                            VLSI & Hardware Systems
                        </h1>

                        <p className="vlsi-subtitle">

                            Designing the future of semiconductor technology,
                            integrated circuits, embedded hardware and intelligent electronic systems.

                        </p>

                    </div>

                </div>


                {/* CONTENT */}

                <div className="vlsi-content">

    <h2 className="section-title">

        OVERVIEW

    </h2>

    <p className="section-text">

       VLSI & Hardware Systems is dedicated to advancing the future of semiconductor
       technology, integrated circuit design, embedded hardware, and intelligent electronic 
       systems. This domain challenges participants to develop innovative hardware solutions 
       that enhance performance, efficiency, reliability, and scalability across modern electronic applications.

    </p>

    <p className="section-text">

       From custom chip architectures and FPGA-based systems to PCB design, embedded controllers, 
       and hardware acceleration, participants are encouraged to solve real-world engineering problems 
       through cutting-edge hardware innovation. As the global demand for semiconductor technologies continues 
       to grow, this domain provides a platform to showcase next-generation electronic system design and 
       engineering excellence.

    </p>

    <div className="section-divider"></div>

    <h2 className="section-title">

        FOCUS AREAS

    </h2>

    <div className="focus-grid">

        <div className="focus-item">FPGA-Based System Design</div>

<div className="focus-item">ASIC Design & Verification</div>

<div className="focus-item">Embedded Hardware Development</div>

<div className="focus-item">PCB Design & High-Speed Layout</div>

<div className="focus-item">Semiconductor Device Application</div>

<div className="focus-item">System-on-Chip (SoC) Architecture</div>

<div className="focus-item">Hardware Security</div>

<div className="focus-item">Hardware Acceleration</div>

<div className="focus-item">Low-Power Electronic Systems</div>

<div className="focus-item">Electronic Design Automation (EDA)</div>

<div className="focus-item">Sensor Interface Design</div>

<div className="focus-item">Very Large Scale Integration (VLSI)</div>

<div className="focus-item">Digital & Analog IC Design</div>

<div className="focus-item">Edge Hardware Platforms</div>

    </div>

    <div className="section-divider"></div>

    <h2 className="section-title">
        RECOMMENDED TECHNOLOGIES
    </h2>

    <div className="focus-grid">

<div className="focus-item">FPGA Development Boards</div>

<div className="focus-item">Xilinx Vivado</div>

<div className="focus-item">Verilog HDL</div>

<div className="focus-item">VHDL</div>

<div className="focus-item">SystemVerilog</div>

<div className="focus-item">Synopsys Tools</div>

<div className="focus-item">KiCad</div>

<div className="focus-item">Altium Designer</div>

<div className="focus-item">STM32</div>

<div className="focus-item">ESP32</div>

<div className="focus-item">Raspberry Pi</div>

<div className="focus-item">ARM Cortex Microcontrollers</div>

<div className="focus-item">MATLAB / Simulink</div>

<div className="focus-item">LTSpice / PSpice</div>

<div className="focus-item">Hardware Simulation Platforms</div>

</div>

    <div className="section-divider"></div>


    <h2 className="section-title">
        VISION
    </h2>

    <p className="section-text">

      Drive the future of semiconductor and electronic hardware innovation by encouraging 
      participants to design scalable, efficient, and intelligent hardware systems that address 
      real-world industrial, healthcare, communication, aerospace, and consumer technology challenges.

    </p>

    <div className="section-divider"></div>

    <div className="register-section">

    <h2>
        READY TO BUILD THE NEXT CHIP?
    </h2>

    <p>
        Transform your hardware innovation into 
        a real-world prototype and compete with the brightest 
        hardware innovators from across India.
    </p>

    <Link
    to="/register?domain=vlsi"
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
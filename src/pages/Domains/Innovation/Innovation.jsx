import "./Innovation.css";

import Navbar from "../../../components/Navbar/Navbar";
import Layout from "../../../components/Layout/Layout";
import { Link } from "react-router-dom";

import InnovationBg from "../../../assets/domains/innovation.png";

export default function Innovation() {

    return (

        <Layout>

            <section className="innovation">

                {/* HERO */}

                <div className="innovation-hero">

                    <img
                        src={InnovationBg}
                        alt="Open Innovation"
                    />

                    <div className="innovation-overlay">

                        <p className="innovation-tag">
                            DOMAIN
                        </p>

                        <h1>
                            Open Innovation
                        </h1>

                        <p className="innovation-subtitle">

                            Where bold ideas become breakthrough engineering solutions beyond traditional boundaries.

                        </p>

                    </div>

                </div>


                {/* CONTENT */}

                <div className="innovation-content">

    <h2 className="section-title">

        OVERVIEW

    </h2>

    <p className="section-text">

        The Open Innovation domain is designed for visionary thinkers, creators, and problem-solvers 
        who aspire to develop breakthrough technologies beyond conventional engineering boundaries. 
        This domain provides complete freedom for participants to identify real-world challenges and 
        propose innovative, impactful, and scalable solutions that may not fit within the predefined 
        competition domains.

    </p>

    <p className="section-text">

       Participants are encouraged to explore emerging technologies, interdisciplinary engineering, 
       sustainability, entrepreneurship, social impact, and futuristic concepts. Whether addressing 
       local community problems or global challenges, the focus should be on originality, feasibility, 
       technical excellence, and meaningful societal impact.

    </p>

    <p className="section-text">

       This domain welcomes disruptive ideas that have the potential to transform industries, improve lives, 
       and shape the future through engineering innovation.

    </p>

    <div className="section-divider"></div>

    <h2 className="section-title">

        FOCUS AREAS

    </h2>

    <div className="focus-grid">

        <div className="focus-item">Sustainable Engineering Solutions</div>

<div className="focus-item">Smart Cities & Urban Innovation</div>

<div className="focus-item">Climate & Environmental Technologies</div>

<div className="focus-item">Smart Agriculture</div>

<div className="focus-item">Water Resource Management</div>

<div className="focus-item">Renewable Energy & Green Technologies</div>

<div className="focus-item">Disaster Management & Public Safety</div>

<div className="focus-item">Education Technologies (EdTech)</div>

<div className="focus-item">FinTech & Digital Inclusion</div>

<div className="focus-item">Smart Manufacturing</div>

<div className="focus-item">Circular Economy Solutions</div>

<div className="focus-item">Human-Centered Design</div>

<div className="focus-item">Entrepreneurship & Product Innovation</div>

<div className="focus-item">Emerging & Future Technologies</div>

<div className="focus-item">Interdisciplinary Engineering Projects</div>

    </div>

    <div className="section-divider"></div>

    <h2 className="section-title">
        RECOMMENDED TECHNOLOGIES
    </h2>

    <div className="focus-grid">

<div className="focus-item">Artificial Intelligence & Machine Learning</div>

<div className="focus-item">Internet of Things (IoT)</div>

<div className="focus-item">Embedded Systems</div>

<div className="focus-item">Robotics & Automation</div>

<div className="focus-item">Cloud Computing</div>

<div className="focus-item">Edge Computing</div>

<div className="focus-item">Blockchain</div>

<div className="focus-item">Mobile & Web Technologies</div>

<div className="focus-item">Data Analytics</div>

<div className="focus-item">Computer Vision</div>

<div className="focus-item">Renewable Energy Technologies</div>

<div className="focus-item">Additive Manufacturing (3D Printing)</div>

<div className="focus-item">Digital Twins</div>

<div className="focus-item">AR/VR & Mixed Reality</div>

<div className="focus-item">Open-Source Hardware & Software</div>

</div>

    <div className="section-divider"></div>


    <h2 className="section-title">
        VISION
    </h2>

    <p className="section-text">

       To foster a culture of creativity, collaboration, and engineering excellence by empowering participants 
       to transform bold ideas into impactful solutions for society, industry, and the future. 
       The Open Innovation domain serves as a platform where imagination meets technology, enabling innovators 
       to address challenges beyond traditional boundaries and create meaningful change through interdisciplinary 
       innovation.

    </p>

    <div className="innovation-note">

    <h3>NOTE</h3>

    <p>

        Projects submitted under the Open Innovation domain should
        demonstrate a clear engineering foundation, technological
        innovation, practical feasibility, and measurable real-world
        impact. Pure business ideas or non-technical concepts without
        significant engineering implementation are not eligible.

    </p>

</div>

<div className="section-divider"></div>

    <div className="register-section">

    <h2>
        READY TO INNOVATE WITHOUT LIMITS?
    </h2>

    <p>
        Have an idea that doesn't fit into a single category? Bring it to 
        life and compete with India's brightest innovators.
    </p>

    <Link
    to="/register?domain=innovation"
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
import "./AI.css";

import Navbar from "../../../components/Navbar/Navbar";
import Layout from "../../../components/Layout/Layout";
import { Link } from "react-router-dom";

import AIBg from "../../../assets/domains/ai.png";

export default function AI() {

    return (

        <Layout>

            <section className="ai">

                {/* HERO */}

                <div className="ai-hero">

                    <img
                        src={AIBg}
                        alt="AI & Intelligent Systems"
                    />

                    <div className="ai-overlay">

                        <p className="ai-tag">
                            DOMAIN
                        </p>

                        <h1>
                            AI & Intelligent Systems
                        </h1>

                        <p className="ai-subtitle">

                            Building intelligent systems powered by artificial intelligence,
                            machine learning and autonomous decision making.
                        </p>

                    </div>

                </div>


                {/* CONTENT */}

                <div className="ai-content">

    <h2 className="section-title">

        OVERVIEW

    </h2>

    <p className="section-text">

        The AI & Intelligent Systems domain focuses on developing smart, autonomous, and data-driven 
        solutions that address complex real-world challenges across industries. Participants are encouraged 
        to leverage Artificial Intelligence (AI), Machine Learning (ML), Computer Vision, Edge AI, and 
        Intelligent Automation to build systems capable of learning, reasoning, decision-making, and 
        adapting to dynamic environments.

    </p>

    <p className="section-text">

       This domain welcomes innovative solutions that combine AI with electronics, embedded systems, 
       robotics, healthcare, communication, smart infrastructure, and industrial automation. The objective 
       is to transform conventional systems into intelligent, efficient, and autonomous technologies that 
       improve productivity, sustainability, and quality of life.

    </p>

    <div className="section-divider"></div>

    <h2 className="section-title">

        FOCUS AREAS

    </h2>

    <div className="focus-grid">

        <div className="focus-item">Artificial Intelligence (AI)</div>

<div className="focus-item">Machine Learning (ML)</div>

<div className="focus-item">Deep Learning</div>

<div className="focus-item">Edge AI & TinyML</div>

<div className="focus-item">Computer Vision</div>

<div className="focus-item">Natural Language Processing (NLP)</div>

<div className="focus-item">Intelligent Robotics</div>

<div className="focus-item">Predictive Analytics</div>

<div className="focus-item">Intelligent Decision Support Systems</div>

<div className="focus-item">Smart Automation</div>

<div className="focus-item">AI for Embedded Systems</div>

<div className="focus-item">AI in Communication Networks</div>

<div className="focus-item">Reinforcement Learning</div>

<div className="focus-item">Explainable AI (XAI)</div>

<div className="focus-item">AI for Sustainable Development</div>

    </div>

    <div className="section-divider"></div>

    <h2 className="section-title">
        RECOMMENDED TECHNOLOGIES
    </h2>

    <div className="focus-grid">

<div className="focus-item">Python</div>

<div className="focus-item">TensorFlow</div>

<div className="focus-item">PyTorch</div>

<div className="focus-item">OpenCV</div>

<div className="focus-item">Scikit-learn</div>

<div className="focus-item">YOLO</div>

<div className="focus-item">NVIDIA Jetson</div>

<div className="focus-item">Raspberry Pi</div>

<div className="focus-item">ESP32</div>

<div className="focus-item">STM32</div>

<div className="focus-item">TensorFlow Lite</div>

<div className="focus-item">Edge Impulse</div>

<div className="focus-item">Arduino UNO</div>

<div className="focus-item">ROS (Robot Operating System)</div>

<div className="focus-item">Jupyter Notebook</div>
</div>

    <div className="section-divider"></div>


    <h2 className="section-title">
        VISION
    </h2>

    <p className="section-text">

       To inspire the development of intelligent technologies that seamlessly integrate AI 
       with engineering systems, enabling innovative solutions for healthcare, communication, 
       manufacturing, transportation, smart cities, and beyond. This domain aims to empower 
       participants to shape the future through responsible, efficient, and impactful artificial intelligence.

    </p>

    <div className="section-divider"></div>

    <div className="register-section">

    <h2>
        READY TO BUILD THE FUTURE OF AI?
    </h2>

    <p>
        Transform your intelligent idea into a real-world prototype and compete with India's brightest AI innovators.
    </p>

    <Link
    to="/register?domain=ai"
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
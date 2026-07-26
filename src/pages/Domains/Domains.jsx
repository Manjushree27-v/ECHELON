import "./Domains.css";

import { Link } from "react-router-dom";

import Communication from "../../assets/domains/communication-bg.png";
import VLSI from "../../assets/domains/vlsi.png";
import Defence from "../../assets/domains/defence.png";
import AI from "../../assets/domains/ai.png";
import Healthcare from "../../assets/domains/healthcare.png";
import Innovation from "../../assets/domains/innovation.png";

import Navbar from "../../components/Navbar/Navbar";
import Layout from "../../components/Layout/Layout";

export default function Domains() {

    const domains = [

{
    title:"Communication Technologies",
    image:Communication,
    link:"/domains/communication"
},

{
    title:"VLSI & Hardware Systems",
    image:VLSI,
    link:"/domains/vlsi"
},

{
    title:"Defence & Aerospace",
    image:Defence,
    link:"/domains/defence"
},

{
    title:"AI & Intelligent Systems",
    image:AI,
    link:"/domains/ai"
},

{
    title:"Healthcare Technologies",
    image:Healthcare,
    link:"/domains/healthcare"
},

{
    title:"Open Innovation",
    image:Innovation,
    link:"/domains/innovation"
}

];

    return (

        <Layout>

            <Navbar />

            <section className="domains">

                <div className="domains-content">

                    <p className="section-tag">
                        DOMAINS
                    </p>

                    <h1>
                        CHOOSE YOUR <br />
                        BATTLEFIELD.
                    </h1>

                    <p className="domains-description">

                        Explore six cutting-edge hardware domains and build
                        innovative solutions that solve real-world challenges.

                    </p>

                    <div className="domains-grid">

    {domains.map((domain, index) => (

        <div
            className="domain-card"
            key={index}
        >

            <img
                src={domain.image}
                alt={domain.title}
            />

            <div className="domain-overlay">

                <h3>
                    {domain.title}
                </h3>

                <Link to={domain.link}>

    <button>

        EXPLORE →

    </button>

</Link>

            </div>

        </div>

    ))}

</div>

                </div>

            </section>

        </Layout>

    );

}
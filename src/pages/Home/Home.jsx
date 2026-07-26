import Layout from "../../components/Layout/Layout";
import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import About from "../../components/About/About";
import Countdown from "../../components/Countdown/Countdown";
import Prizes from "../../components/Prizes/Prizes";

export default function Home() {

    return (

        <Layout>

            <Navbar />

            <Hero />

            <About />

            <Countdown />

            <Prizes />

        </Layout>

    );

}
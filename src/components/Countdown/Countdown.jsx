import "./Countdown.css";
import { useEffect, useState } from "react";

export default function Countdown() {

    const targetDate = new Date("September 24, 2026 09:00:00").getTime();

    const calculateTimeLeft = () => {

        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference <= 0) {
            return {
                days: 0,
                hours: 0,
                minutes: 0,
                seconds: 0,
            };
        }

        return {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / (1000 * 60)) % 60),
            seconds: Math.floor((difference / 1000) % 60),
        };
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {

        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);

    }, []);

    return (

        <section className="countdown">

        <div className="countdown-header">

            <div className="line"></div>

            <h2>COUNTDOWN TO ECHELON</h2>

            <div className="line"></div>

        </div>

        <div className="countdown-panel">

            <div className="time-card">

                <span>{String(timeLeft.days).padStart(2, "0")}</span>

                <p>DAYS</p>

            </div>

            <div className="time-card">

                <span>{String(timeLeft.hours).padStart(2, "0")}</span>

                <p>HOURS</p>

            </div>

            <div className="time-card">

                <span>{String(timeLeft.minutes).padStart(2, "0")}</span>

                <p>MINUTES</p>

            </div>

            <div className="time-card">

                <span>{String(timeLeft.seconds).padStart(2, "0")}</span>

                <p>SECONDS</p>

            </div>

        </div>

    </section>


    );

}
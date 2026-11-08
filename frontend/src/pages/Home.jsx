import { useEffect } from "react";
import { useLocation } from "react-router";


import Hero from "../components/Hero";
import Features from "../components/Features";
import Roadmap from "../components/Roadmap";

function Home() {
    const location = useLocation();

    useEffect(() => {
    if (location.hash) {
        const element = document.querySelector(location.hash);

        if (element) {
            element.scrollIntoView({
                behavior: "smooth"
            });
        }
    }
}, [location]);
    return (
        <>
           
            <Hero />
            <Features />
            <Roadmap />
        </>
    );
}

export default Home;
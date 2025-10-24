import React, { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import Banner from "../Components/Banner";
import About from "../Components/About";
import Loader from "../Components/Loader";
import AOS from "aos";
import "aos/dist/aos.css";
import Apps from "../Components/Apps";
import Why from "../Components/Why";
import WhatNext from "../Components/What";
import Testimonials from "../Components/test";
import StayConnected from "../Components/Stay";
import Footer from "../Components/Footer";
import ContactSection from "../Components/Contact";

function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1200 });
    const timer = setTimeout(() => setIsLoaded(true), 6000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {!isLoaded && <Loader />}

      {isLoaded && (
        <>
          <Navbar />

          <section id="home">
            <Banner />
          </section>

          <section id="about">
            <About />
          </section>

          <section id="apps">
            <Apps />
          </section>

          <section id="why">
            <Why />
          </section>

          <section id="next">
            <WhatNext />
          </section>

          <section id="testimonials">
            <Testimonials />
          </section>

          <section id="contact">
            <StayConnected />
          </section>

          <section id="contact-form">
            <ContactSection />
          </section>

          <Footer />
        </>
      )}
    </>
  );
}

export default Home;

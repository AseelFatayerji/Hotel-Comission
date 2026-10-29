import Navbar from "../components/Navbar";
import Hero from "./Hero";
import Room from "./Rooms";
import Testimonials from "./Testimonials";
import Footer from "./Footer";
import Contact from "./Contact";

import { db } from "../firebase";
import { ref, onValue, off } from "firebase/database";
import { useEffect, useState } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMediaQuery } from "react-responsive";
import About from "./About";
import Numbers from "../components/Numbers";
import Promotions from "../components/Promotions";
import Gallery from "../components/MiniGallery";
import CallToAction from "../components/CallToAction";

gsap.registerPlugin(ScrollTrigger);

function MainPage() {
  const isMobile = useMediaQuery({ query: "(max-width: 850px)" });
  return (
    <>
      <Navbar isMobile={isMobile} />
      <div className="section1">
        <Hero isMobile={isMobile} />
      </div>
      <div className="cover-wrapper bg-white ">
        <div className="section2">
          <About isMobile={isMobile} />
          <Numbers isMobile={isMobile} />
        </div>
        <div className="section3 overflow-hidden">
          {/* <Testimonials isMobile={isMobile} /> */}
        </div>
        <div className="section4 ">
          <Promotions isMobile={isMobile} />
          <Gallery isMobile={isMobile} />
          <CallToAction />
        </div>
      </div>
    </>
  );
}

export default MainPage;

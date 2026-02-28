import React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useState, useRef } from "react";
import "remixicon/fonts/remixicon.css";
import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

// Create a Lenis instance
const lenis = new Lenis({
  duration: 1.1, // scroll speed (seconds)
  easing: (t) => t, // easing function
  smooth: true, // enable smooth scrolling
});
const App = () => {
  const [ShowContent, setShowContent] = useState(false);
  const mainRef = useRef(null);
  const tlRef = useRef(null);
  const scrolldownRef = useRef(null);
  useEffect(() => {
    let rafId;
    const raf = (t) => {
      lenis.raf(t);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.to(".vi-mask-group", {
      rotate: 20,
      duration: 3,
      ease: "power4.inOut",
      transformOrigin: "center center",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.9,
      ease: "Expo.easeinOut",
      transformOrigin: "center center",
      opacity: 0,
      onUpdate: function () {
        if (tl.progress() >= 0.9) {
          tlRef.current.remove();
          setShowContent(true);
          this.kill();
        }
      },
    });
  });
  useGSAP(() => {
    if (ShowContent) {
      // Bounce the entire scrolldown container
      gsap.to(".scrolldown", {
        y: 20,
        repeat: -1,
        yoyo: true,
        duration: 0.8,
        ease: "power1.inOut",
      });
      gsap.from(".overlay", {
        backgroundColor: "pink",
        duration: 0.3,
        ease: "power1.inOut",
      });
    }
  }, [ShowContent]);
  useGSAP(() => {
    const gtaOriginalX = gsap.getProperty(".gta", "x");

    // Bounce the entire scrolldown container
    if (mainRef?.current) {
      mainRef.current.addEventListener("mousemove", (e) => {
        const xval = (e.clientX / window.innerWidth - 0.5) * 40;

        console.log(xval);
        gsap.to(".gta", {
          x: gtaOriginalX + gtaOriginalX * (xval / 200),

          duration: 0.5,
        });
        gsap.to(".sky", {
          x: `${xval * 0.1}%`,
          ease: "elastic.inout()",
        
          scale: 1.2,
          duration: 1.4,
          delay: 0,
        });
  

        gsap.to(".bg", {
          x: `${xval * 0.15}%`,
          ease: "elastic.inout()",
      
          scale: 1.2,
          duration: 1.3,
          delay: 0,
        });
      });
            gsap.to(".girl",{
          filter: "blur(0px)",   // target blur amount
    duration: 4,         // animation time
    ease: "power2.out"
        });
        gsap.to(".bg",{
          rotate: 0,
          scale: 1.2,
          duration: 1.3,
          delay: 0,

        });
        gsap.to(".sky",{
           rotate: 0,
          scale: 1.2,
          duration: 1.4,
          delay: 0,
        });

    }
  }, [ShowContent]);
  return (
    <>
      <div
        className="svg flex items-center justify-center fixed top-0 left-0 z-10 w-full h-screen overflow-hidden bg-[#000]"
        ref={tlRef}
      >
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
     
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>

      {ShowContent && (
        <div className="main relative w-full h-screen bg-zinc-900 ">
          <div
            className="overlay absolute top-0 left-0 w-full h-full  z-[9999]"
            ref={mainRef}
          ></div>
          <div className="landing w-full h-screen flex ">
            <div className="navbar absolute z-10 w-full h-[10%] flex items-center bg-white/20 backdrop-blur-md ">
              <div className="logo flex gap-2">
                <div className="lines flex flex-col gap-[6px] p-2">
                  <div className="line w-11 h-[5px] bg-white [box-shadow:2px_2px_4px_rgba(0,0,0,0.5)]"></div>
                  <div className="line w-8 h-[5px] bg-white [box-shadow:2px_2px_4px_rgba(0,0,0,0.5)]"></div>
                  <div className="line w-5 h-[5px] bg-white [box-shadow:2px_2px_4px_rgba(0,0,0,0.5)]"></div>
                </div>
                <h3 className="text-3xl font-bold text-white -mt-[0.1rem] [text-shadow:2px_2px_4px_rgba(0,0,0,0.5)] font-pricedown">
                  Rockstar
                </h3>
              </div>
            </div>
            <div className="imgdiv relative overflow-hidden w-full h-screen ">
              <img
                src="./sky.png"
                alt=""

                className=" sky scale-[2] rotate-[30deg] absolute top-0 left-0 z-1 w-full h-full object-cover"
              />
              <img
                src="./bg.png"
                alt=""
                className="bg scale-[2] rotate-[30deg] absolute top-0 left-0 z-2 w-full h-full object-cover"
              />
              <div className="relative overflow-hidden w-full h-screen z-3">
                <div className="absolute top-0 left-0 w-full h-full">
                  <img
                    src="./girlbg.png"
                    className=" girl absolute left-1/2 blur-[5px] -translate-x-1/2 translate-y-[4%] scale-75 z-3"
                  />
                  <div className="gta absolute font-pricedown z-2 font-bold text-white/80  text-[10vw] top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 leading-none tracking-wide [-webkit-text-stroke:1.6px_black] [text-shadow:2px_2px_4px_rgba(0,0,0,0.3)]">
                    <h1 className="block -ml-10">Grand</h1>
                    <h1 className="block ml-20">Theft</h1>
                    <h1 className="block -ml-20">Auto</h1>
                  </div>
                </div>
              </div>
            </div>
            <div className="btmbar bg-gradient-to-t from-black/70 to-transparent w-full absolute z-10 bottom-0 left-0 h-10"></div>
            <div className="scrolldown absolute z-10 bottom-10 left-1/2 -translate-x-1/2">
              <a href="#contain"><i className="ri-arrow-down-wide-line text-white text-4xl"></i></a>
            </div>
            <div className="ps4 absolute bottom-0 left-0 -translate-x-45 translate-y-10 z-10 scale-55">
              <img src="ps5.png" alt="" />
            </div>
          </div>
          <div className="w-full h-screen flex items-center justify-center px-10 bg-black">
            <div className="contain flex w-full h-[80%] " id="contain">
              <div className="limg relative w-1/2 bg-black overflow-hidden">
                <img src="./imag.png" className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[0.9] shadow-2xl-[0px_0px_10px_10px_rgba(255,255,255,0.9)]" alt="" />
              </div>
              <div className="rimg w-1/2 text-white font-bold font-pricedown text-5xl leading-none ">
              <h1 className="text-8xl">fun</h1>  
              <h1 className="text-8xl">to_make</h1>
              <p className="text-2xl font-[helvetica] mt-5">Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae error adipisci voluptates nisi aut dolores. Maxime, deleniti? Nesciunt ut molestias incidunt facilis ullam odit.</p>  
              <p className="text-2xl font-[helvetica] mt-2">Lorem ipsum dolor Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro quod, aliquid quam sed blanditiis, odit amet eveniet dolore modi explicabo voluptate natus! sit amet consectetur adipisicing elit. Repudiandae error adipisci voluptates nisi aut dolores. Maxime, deleniti? Nesciunt ut molestias incidunt facilis ullam odit.</p>  
              <button className="bg-yellow-400 text-black cursor-pointer hover:bg-yellow-700 font-bold font-pricedown text-3xl px-10 py-3 mt-10">Buy Now </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default App;

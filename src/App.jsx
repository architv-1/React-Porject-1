import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";

function App() {
  let [showContent, setShowContent] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "Power4.easeInOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          const svgEl = document.querySelector(".svg");
          if (svgEl) svgEl.remove();
          setShowContent(true);
          this.kill();
        }
      },
    });
  });

  useGSAP(() => {
    if (!showContent) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isTablet: "(min-width: 640px) and (max-width: 1023px)",
        isMobile: "(max-width: 639px)",
      },
      (context) => {
        const { isMobile, isTablet } = context.conditions;

        gsap.to(".main", {
          scale: 1,
          rotate: 0,
          duration: 2,
          delay: -1,
          ease: "Expo.easeInOut",
        });

        gsap.to(".sky", {
          scale: 1.1,
          rotate: 0,
          duration: 2,
          delay: -0.8,
          ease: "Expo.easeInOut",
        });

        gsap.to(".bg", {
          scale: 1.1,
          rotate: 0,
          duration: 2,
          delay: -0.8,
          ease: "Expo.easeInOut",
        });

        gsap.to(".character", {
          scale: isMobile ? 0.95 : isTablet ? 1.15 : 1.32,
          xPercent: -50,
          left: "50%",
          bottom: isMobile ? "-18%" : isTablet ? "-26%" : "-32%",
          rotate: 0,
          duration: 2,
          delay: -0.8,
          ease: "Expo.easeInOut",
        });

        gsap.to(".text", {
          scale: 1,
          rotate: 0,
          duration: 2,
          delay: -0.8,
          ease: "Expo.easeInOut",
        });
      }
    );

    const main = document.querySelector(".main");

    const handleMouseMove = (e) => {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".main .text", {
        x: `${xMove * 0.4}%`,
      });
      gsap.to(".sky", {
        x: xMove,
      });
      gsap.to(".bg", {
        x: xMove * 1.7,
      });
    };

    if (window.matchMedia("(pointer: fine)").matches) {
      main?.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      main?.removeEventListener("mousemove", handleMouseMove);
      mm.revert();
    };
  }, [showContent]);

  return (
    <>
      <div className="svg flex items-center justify-center fixed top-0 left-0 z-[100] w-full h-screen overflow-hidden bg-[#000]">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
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
      {showContent && (
        <div className="main w-full min-h-screen overflow-x-hidden rotate-[-10deg] scale-[1.7]">
          <div className="landing overflow-hidden relative w-full h-screen min-h-[500px] bg-black">
            <div className="navbar absolute top-0 left-0 z-[10] w-full py-4 px-4 sm:py-6 sm:px-8 md:py-8 md:px-10 flex items-center justify-between">
              <div className="logo flex items-center gap-4 sm:gap-6 md:gap-7">
                <div className="lines flex flex-col gap-[3px] sm:gap-[5px]">
                  <div className="line w-10 sm:w-12 md:w-15 h-1.5 sm:h-2 bg-white"></div>
                  <div className="line w-5 sm:w-6 md:w-8 h-1.5 sm:h-2 bg-white"></div>
                  <div className="line w-3 sm:w-4 md:w-5 h-1.5 sm:h-2 bg-white"></div>
                </div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl -mt-[4px] sm:-mt-[8px] leading-none text-white font-bold tracking-wider">
                  Rockstar
                </h3>
              </div>
            </div>

            <div className="imagesdiv relative overflow-hidden w-full h-full">
              <img
                className="absolute sky scale-[1.5] rotate-[-20deg] top-0 left-0 w-full h-full object-cover"
                src="./sky.png"
                alt="Sky Background"
              />
              <img
                className="absolute scale-[1.8] rotate-[-3deg] bg top-0 left-0 w-full h-full object-cover"
                src="./bg.png"
                alt="City Background"
              />
              <div className="text text-white flex flex-col gap-0 sm:gap-1 md:gap-2 absolute top-6 sm:top-10 md:top-12 left-1/2 -translate-x-1/2 scale-[1.4] rotate-[-10deg] text-center w-full max-w-7xl px-4 pointer-events-none z-10">
                <h1 className="text-[14vw] sm:text-[11vw] md:text-[8rem] lg:text-[10rem] xl:text-[12rem] leading-none -ml-6 sm:-ml-16 md:-ml-28 lg:-ml-40 drop-shadow-2xl">
                  grand
                </h1>
                <h1 className="text-[14vw] sm:text-[11vw] md:text-[8rem] lg:text-[10rem] xl:text-[12rem] leading-none ml-4 sm:ml-10 md:ml-16 lg:ml-20 drop-shadow-2xl">
                  theft
                </h1>
                <h1 className="text-[14vw] sm:text-[11vw] md:text-[8rem] lg:text-[10rem] xl:text-[12rem] leading-none -ml-6 sm:-ml-16 md:-ml-28 lg:-ml-40 drop-shadow-2xl">
                  auto
                </h1>
              </div>
              <img
                className="absolute character -bottom-[200%] left-1/2 -translate-x-1/2 scale-[2.2] rotate-[-20deg] max-w-none h-[65vh] sm:h-[82vh] md:h-[98vh] w-auto pointer-events-none z-20 object-contain"
                src="./girlbg.png"
                alt="Main Character"
              />
            </div>
            <div className="btmbar text-white absolute bottom-0 left-0 w-full py-4 px-6 sm:py-6 sm:px-10 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-between z-30">
              <div className="flex gap-3 items-center">
                <i className="text-2xl sm:text-3xl md:text-4xl ri-arrow-down-line animate-bounce"></i>
                <h3 className="text-base sm:text-lg md:text-xl font-[Helvetica_Now_Display]">
                  Scroll Down
                </h3>
              </div>
              <img
                className="sm:absolute sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 h-[35px] sm:h-[45px] md:h-[55px] w-auto object-contain"
                src="./ps5.png"
                alt="Console Logos"
              />
            </div>
          </div>
          <div className="w-full min-h-screen flex items-center justify-center bg-black py-16 px-6 sm:px-10 md:px-16 lg:px-24 overflow-hidden">
            <div className="cntnr flex flex-col lg:flex-row text-white w-full max-w-7xl items-center justify-between gap-10 lg:gap-16 my-auto">
              <div className="limg relative w-full lg:w-1/2 flex items-center justify-center min-h-[280px] sm:min-h-[400px] lg:min-h-[500px]">
                <img
                  className="max-w-full h-auto object-contain scale-[1.1] sm:scale-[1.25] transition-transform duration-500 hover:scale-[1.3]"
                  src="./imag.png"
                  alt="GTA VI Gameplay Preview"
                />
              </div>
              <div className="rg w-full lg:w-[45%] py-4 lg:py-10 flex flex-col justify-center text-left">
                <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight font-bold tracking-tight text-yellow-500 drop-shadow-md">
                  Still Running,
                </h1>
                <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight font-bold tracking-tight text-white mb-4 sm:mb-6">
                  Not Hunting
                </h1>
                <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl font-[Helvetica_Now_Display] text-gray-300 leading-relaxed">
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Distinctio possimus, asperiores nam, omnis inventore nesciunt
                  a architecto eveniet saepe, ducimus necessitatibus at
                  voluptate.
                </p>
                <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl font-[Helvetica_Now_Display] text-gray-400 leading-relaxed">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. At
                  eius illum fugit eligendi nesciunt quia similique velit
                  excepturi soluta tenetur illo repellat consectetur laborum
                  eveniet eaque, dicta, hic quisquam? Ex cupiditate ipsa nostrum
                  autem sapiente.
                </p>
                <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl font-[Helvetica_Now_Display] text-gray-400 leading-relaxed">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. At
                  eius illum fugit eligendi nesciunt quia similique velit
                  excepturi soluta tenetur illo repellat consectetur laborum
                  eveniet eaque, dicta, hic quisquam? Ex cupiditate ipsa nostrum
                  autem sapiente.
                </p>
                <div className="mt-6 sm:mt-8">
                  <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-4 sm:px-8 sm:py-6 text-xl sm:text-2xl md:text-3xl font-bold rounded-lg shadow-lg hover:shadow-yellow-500/20 transform hover:-translate-y-1 transition-all duration-200 cursor-pointer">
                    Download Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
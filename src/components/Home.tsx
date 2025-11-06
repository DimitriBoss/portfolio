import React, { useEffect, useRef } from "react";
import About from "./About";

const Home = () => {
  const revealSectionRef = useRef(null);
  const revealImageWrapperRef = useRef(null);
  const revealTextTopRef = useRef(null);
  const revealTextBottomRef = useRef(null);
  const revealImageRef = useRef(null);

  useEffect(() => {
    // Ces références pointent maintenant vers les vrais éléments du DOM
    const revealSection = revealSectionRef.current;
    const revealImageWrapper = revealImageWrapperRef.current;
    const revealTextTop = revealTextTopRef.current;
    const revealTextBottom = revealTextBottomRef.current;
    const revealImage = revealImageRef.current;

    const animateReveal = () => {
      const rect = revealSection.getBoundingClientRect();
      const sectionHeight = revealSection.offsetHeight;
      const windowHeight = window.innerHeight;
      const maxScrolled = sectionHeight - windowHeight;

      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / maxScrolled));
      const imageProgress = Math.max(0, Math.min(1, progress * 1.2));
      const clipValue = 50 - imageProgress * 50;
      revealImageWrapper.style.clipPath = `inset(${clipValue}% 0% ${clipValue}% 0%)`;
      const scale = 1.5 - imageProgress * 0.5;
      revealImage.style.transform = `scale(${scale})`;
      const textProgress = Math.max(0, Math.min(1, progress * 1.2));
      const topOffset = 50 - clipValue;
      revealTextTop.style.transform = `translateY(calc(-00% - ${topOffset}vh))`;
      revealTextTop.style.opacity = Math.max(0, 1 - textProgress * 1.5);

      const bottomOffset = 50 - clipValue;
      revealTextBottom.style.transform = `translateY(${bottomOffset}vh)`;
      revealTextBottom.style.opacity = Math.max(0, 1 - textProgress * 1.5);

      console.log("valeur de rect", rect);
      console.log("valeur de sectionHeight", sectionHeight);
      console.log("valeur de window", windowHeight);
      console.log("valeur scrollé", scrolled);
      console.log("valeur progress", progress);
      console.log("valeur clipValue", clipValue);
      console.log("valeur topOffset");
      console.log("valeur bottomOffset", bottomOffset);
    };

    window.addEventListener("scroll", animateReveal);

    animateReveal();

    return () => {
      window.removeEventListener("scroll", animateReveal);
    };
  }, []);

  return (
    <section
      className="reveal-section h-[300vh] relative "
      id="revealSection"
      ref={revealSectionRef}
    >
      <div className="reveal-container h-screen sticky top-0 flex items-center justify-center overflow-hidden">
        <div className="reveal-content h-screen w-screen flex items-center justify-center relative ">
          <div className="reveal-text absolute w-full h-full z-2 flex flex-col items-center justify-center  ">
            <div
              ref={revealTextTopRef}
              className="reveal-text-top absolute top-1/2 -translate-y-full duration-75 transition-all ease-out"
            >
              <h1 className="font-Anton text-[12vw] pointer-events-none leading-52">
                AGOSSOU KOUKOUTO
              </h1>
            </div>
            <div
              ref={revealTextBottomRef}
              className="reveal-text-bottom flex flex-col absolute top-1/2 translate-y-0 duration-75 transition-opacity ease-out"
            >
              <h1 className="font-Anton text-[12vw] pointer-events-none leading-70">
                Crépin Dimitri
              </h1>
              <div className="w-full flex justify-center gap-40">
                <a
                  href="#"
                  className="btn btn-secondary text-3xl font-Anton p-8 cursor-pointer"
                >
                  Telecharger CV
                </a>
                <a
                  href="#"
                  className="btn btn-wide btn-neutral text-3xl font-Anton p-8 cursor-pointer"
                >
                  Portefolio Web
                </a>
              </div>
            </div>
          </div>
          <div
            ref={revealImageWrapperRef}
            className="reveal-image-wrapper absolute w-full h-full [clip-path:inset(50% 0% 50% 0%)] transition-all duration-75 ease-out "
          >
            <About ref={revealImageRef} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;

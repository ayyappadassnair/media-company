"use client";
import "./home.scss";
import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function Home() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // ✅ Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.4,
      smooth: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time) {
      lenis.raf(time);
      ScrollTrigger.update();
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // ✅ Sync scroll with ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // ✅ Your GSAP Animations
    gsap.fromTo(
      ".logo",
      { opacity: 1 },
      {
        opacity: 0,
        scrollTrigger: {
          trigger: ".cubes",
          start: "top center",
          end: "bottom center",
          scrub: true,
        },
      }
    );

    gsap.fromTo(
      ".cubes",
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: ".cubes",
          start: "top center",
          end: "bottom center",
          scrub: true,
        },
      }
    );

    return () => {
      lenis.destroy();
      ScrollTrigger.killAll();
    };
  }, []);
  return (
    <>
      <div className="pin-spacer">
        <section className="sticky">
          <div className="logo" aria-hidden="true">
            {/* style={{ filter: "blur(20px)", opacity: 0 }} */}
            <div className="col">
              <div className="block block-1" />
              <div className="block block-2" />
            </div>
            <div className="col">
              <div className="block block-3" />
              <div className="block block-4" />
            </div>
            <div className="col">
              <div className="block block-5" />
              <div className="block block-6" />
            </div>
          </div>
          <div className="cubes">
            <div className="cube cube-1">
              <div className="front">
                <img src="./img1.jpg.png" alt="" />
              </div>
              <div className="back">
                <img src="/img2.jpg.png" alt="" />
              </div>
              <div className="right">
                <img src="./img3.jpg.png" alt="" />
              </div>
              <div className="left">
                <img src="./img4.jpg.png" alt="" />
              </div>
              <div className="top">
                <img src="./img5.jpg.png" alt="" />
              </div>
              <div className="bottom">
                <img src="./img6.jpg.png" alt="" />
              </div>
            </div>
            <div className="cube cube-2">
              <div className="front">
                <img src="./img7.jpg.png" alt="" />
              </div>
              <div className="back">
                <img src="/img8.jpg.png" alt="" />
              </div>
              <div className="right">
                <img src="./img9.jpg.png" alt="" />
              </div>
              <div className="left">
                <img src="./img10.jpg.png" alt="" />
              </div>
              <div className="top">
                <img src="./img11.jpg.png" alt="" />
              </div>
              <div className="bottom">
                <img src="./img12.jpg.png" alt="" />
              </div>
            </div>

            <div className="cube cube-3">
              <div className="front">
                <img src="./img13.jpg.png" alt="" />
              </div>
              <div className="back">
                <img src="/img14.jpg.png" alt="" />
              </div>
              <div className="right">
                <img src="./img15.jpg.png" alt="" />
              </div>
              <div className="left">
                <img src="./img16.jpg.png" alt="" />
              </div>
              <div className="top">
                <img src="./img17.jpg.png" alt="" />
              </div>
              <div className="bottom">
                <img src="./img18.jpg.png" alt="" />
              </div>
            </div>

            <div className="cube cube-4">
              <div className="front"></div>
              <div className="back"></div>
              <div className="right"></div>
              <div className="left"></div>
              <div className="top"></div>
              <div className="bottom"></div>
            </div>

            <div className="cube cube-5">
              <div className="front"></div>
              <div className="back"></div>
              <div className="right"></div>
              <div className="left"></div>
              <div className="top"></div>
              <div className="bottom"></div>
            </div>

            <div className="cube cube-6">
              <div className="front"></div>
              <div className="back"></div>
              <div className="right"></div>
              <div className="left"></div>
              <div className="top"></div>
              <div className="bottom"></div>
            </div>
          </div>
          <div className="header-1">
            <h1 className="">
              The First Media Company crafted For the <br />
              Digital First generation
            </h1>
          </div>
          <div className="header-2">
            <h2>Where innovation meets precision.</h2>
            <p>
              Symphonia unites visionary thinkers, creative architects, and
              analytical experts, collaborating seamlessly to transform
              challenges into oppurtunities. Together, we deliver tailored
              solutions that drive impact and inspire growth.
            </p>
          </div>
        </section>
      </div>
      <section className="about">
        <h2>Your next section goes here.</h2>
      </section>
    </>
  );
}

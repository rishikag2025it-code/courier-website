"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import Footer from "./components/Footer";

export default function Home() {
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      headingRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
      }
    )
      .fromTo(
        descriptionRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 }
      )
      .fromTo(
        buttonRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      );

    return () => tl.kill();
  }, []);

  return (
    <>
      {/* =================================
          SECTION 01 — HERO
      ================================= */}

      <main className="hero">
        <nav className="navbar">
          <div className="logo">
            TRANSIT<span>.</span>
          </div>

          <div className="nav-links">
            <a href="#">Home</a>
            <a href="#journey">Journey</a>
            <a href="#global">Global Network</a>
            <a href="#contact">Contact</a>
          </div>

          <button className="nav-button">
            Track Shipment ↗
          </button>
        </nav>

        <section className="hero-content">
          <div className="hero-text">
            <p className="eyebrow">
              DELIVERING MORE THAN PACKAGES
            </p>

            <h1 ref={headingRef}>
              EVERY PACKAGE
              <br />
              HAS A <span>STORY.</span>
            </h1>

            <p className="description" ref={descriptionRef}>
              We're here to make sure every story reaches its destination.
              Connecting people, businesses and possibilities.
            </p>

            <button className="hero-button" ref={buttonRef}>
              TRACK YOUR SHIPMENT <span>↗</span>
            </button>
          </div>

          {/* STATIONARY TRUCK */}

          <div className="truck-container">
            <Image
              src="/images/truck.png"
              alt="Delivery truck"
              width={1100}
              height={550}
              priority
              className="truck"
            />
          </div>
        </section>

        <div className="hero-bottom">
          <span>01 — GLOBAL LOGISTICS</span>
          <span>DELIVERING POSSIBILITIES WORLDWIDE</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </main>

      {/* =================================
          SECTION 02 — THE JOURNEY
      ================================= */}

      <section className="journey-section" id="journey">
        <div className="journey-top">
          <span>02 / THE JOURNEY</span>
          <span>NO TWO JOURNEYS ARE THE SAME.</span>
        </div>

        <div className="journey-heading">
          <p>BEYOND THE ORDINARY.</p>

          <h2>
            THE JOURNEY
            <br />
            NEVER LOOKS
            <br />
            <span>THE SAME.</span>
          </h2>

          <div className="journey-description">
            Every destination has a reason.
            Every delivery has a purpose.
            We're here for all of them.
          </div>
        </div>

        {/* THREE VISUAL JOURNEYS */}

        <div className="journey-scenes">

          {/* AIR FREIGHT */}

          <div className="journey-scene scene-one">
            <Image
              src="/images/airplane.jpg"
              alt="Cargo airplane"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            <div className="scene-overlay">
              <span>01 / THE SKIES</span>

              <h3>
                ACROSS
                <br />
                THE SKIES.
              </h3>

              <p>Taking possibilities further.</p>
            </div>
          </div>

          {/* ROAD FREIGHT */}

          <div className="journey-scene scene-two">
            <Image
              src="/images/delivery-truck.jpg"
              alt="Delivery truck"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            <div className="scene-overlay">
              <span>02 / THE ROADS</span>

              <h3>
                THROUGH
                <br />
                EVERY ROAD.
              </h3>

              <p>Bringing destinations closer.</p>
            </div>
          </div>

          {/* OCEAN FREIGHT */}

          <div className="journey-scene scene-three">
            <Image
              src="/images/cargo-port.jpg"
              alt="Cargo shipping port"
              fill
              sizes="100vw"
            />

            <div className="scene-overlay">
              <span>03 / THE BORDERS</span>

              <h3>
                BEYOND
                <br />
                EVERY BORDER.
              </h3>

              <p>Connecting a world of opportunities.</p>
            </div>
          </div>

        </div>

        {/* MOVING TEXT STRIP */}

        <div className="journey-marquee">
          <div className="journey-marquee-track">
            <span>
              PICKED UP WITH PURPOSE  -   MOVED WITH PRECISION  -
                 DELIVERED WITH CARE 
            </span>

            <span aria-hidden="true">
              PICKED UP WITH PURPOSE  -   MOVED WITH PRECISION  - 
                  DELIVERED WITH CARE 
            </span>
          </div>
        </div>
      </section>

      {/* =================================
          SECTION 03 — GLOBAL PRESENCE
      ================================= */}

      <section className="global-section" id="global">

        <div className="global-top">
          <span>03 / GLOBAL PRESENCE</span>
          <span>BEYOND BORDERS.</span>
        </div>

        <div className="global-content">

          <div className="global-heading">
            <p>OUR WORLD. OUR JOURNEY.</p>

            <h2>
              DISTANCES
              <br />
              MEAN
              <br />
              <span>NOTHING.</span>
            </h2>
          </div>

          <div className="global-description">
            <span className="global-small-label">
              CONNECTING THE WORLD
            </span>

            <p>
              From local beginnings to global destinations,
              we make every connection count.
            </p>

            <p>
              Across skies, oceans and borders,
              we're moving possibilities forward.
            </p>

            <span className="global-description-bottom">
              GLOBAL LOGISTICS / TRANSIT
            </span>
          </div>

        </div>

        {/* WORLD MAP IMAGE */}

        <div className="global-map-image">
          <Image
            src="/images/world-map.png"
            alt="World map representing global reach"
            fill
            sizes="(max-width: 768px) 100vw, 86vw"
            priority={false}
          />
        </div>

        {/* MAP CAPTION */}

        <div className="global-map-caption">
          <p>THE WORLD IS WIDE. OUR REACH IS WIDER.</p>

          <span>
            WHEREVER THE JOURNEY LEADS, WE MOVE WITH PURPOSE.
          </span>
        </div>

        {/* SECTION FOOTER */}

        <div className="global-bottom">
          <span>ONE WORLD. ENDLESS POSSIBILITIES.</span>
          <span>TRANSIT / 03</span>
        </div>

      </section>

      {/* =================================
          SECTION 04 — FOOTER
      ================================= */}

      <Footer />

    </>
  );
}
"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// a = angle around the logo (degrees), d = distance factor, r = starting tilt
const receipts = [
  { src: "/receipts/brew-bean.svg", h: 288, a: 200, d: 1, r: -14 },
  { src: "/receipts/metro-cab.svg", h: 288, a: 330, d: 1, r: 11 },
  { src: "/receipts/paper-pine.svg", h: 340, a: 150, d: 0.9, r: 9 },
  { src: "/receipts/cloudhost.svg", h: 288, a: 30, d: 0.95, r: -10 },
  { src: "/receipts/green-bowl.svg", h: 262, a: 270, d: 0.85, r: 6 },
  { src: "/receipts/corner-store.svg", h: 314, a: 90, d: 0.85, r: -7 },
];

export default function SortedMoment() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // receipts are centered by GSAP so we can move them with x / y
        gsap.set(".rc", { xPercent: -50, yPercent: -50 });
        gsap.set(".eye", { scale: 0, transformOrigin: "50% 50%" });
        gsap.set(".tick", { strokeDashoffset: 1, autoAlpha: 0 });
        gsap.set(".word", { autoAlpha: 0, y: 24 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${window.innerHeight * 2.2}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true, // re-measure on resize
          },
        });

        // 1. receipts start scattered around the logo, then get pulled in behind it
        tl.fromTo(
          ".rc",
          {
            x: (i) => Math.cos((receipts[i].a * Math.PI) / 180) * window.innerWidth * 0.36 * receipts[i].d,
            y: (i) => Math.sin((receipts[i].a * Math.PI) / 180) * window.innerHeight * 0.34 * receipts[i].d,
            rotation: (i) => receipts[i].r,
            scale: 1,
            autoAlpha: 1,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 0.3,
            duration: 1.2,
            ease: "power2.in",
            stagger: 0.08,
          }
        )
          // fade each one just as it disappears behind the logo
          .to(".rc", { autoAlpha: 0, duration: 0.25, stagger: 0.08 }, "<0.95")
          // 2. the logo "swallows" them with a little squash
          .to(".logo", { scale: 1.07, duration: 0.15, yoyo: true, repeat: 1, ease: "power1.inOut" })
          // 3. face wakes up, tick draws last
          .to(".eye", { scale: 1, duration: 0.3, ease: "back.out(2)", stagger: 0.05 })
          .to(".tick", { autoAlpha: 1, strokeDashoffset: 0, duration: 0.6, ease: "none" })
          // 4. the word
          .to(".word", { autoAlpha: 1, y: 0, duration: 0.4 })
          .to({}, { duration: 0.3 }); // hold on the finished logo before unpinning
      });

      // reduced motion: show the finished state, no pinning, no movement
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".rc", { autoAlpha: 0 });
        gsap.set(".eye", { scale: 1 });
        gsap.set(".tick", { strokeDashoffset: 0, autoAlpha: 1 });
        gsap.set(".word", { autoAlpha: 1, y: 0 });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      aria-label="Your receipts, sorted"
      className="relative flex h-screen flex-col items-center justify-center overflow-hidden"
    >
      {/* decorative receipts, hidden until GSAP places them */}
      {receipts.map((c) => (
        <Image
          key={c.src}
          src={c.src}
          alt=""
          aria-hidden="true"
          width={220}
          height={c.h}
          unoptimized
          className="rc absolute top-1/2 left-1/2 z-0 h-auto w-[100px] opacity-0 sm:w-[130px] md:w-[160px]"
        />
      ))}

      {/* inline SVG so the eyes and tick can be animated separately */}
      <svg
        viewBox="0 0 64 64"
        role="img"
        aria-label="Sorted logo"
        className="logo relative z-10 size-40 md:size-52"
      >
        <defs>
          <radialGradient id="sm-grad" cx="32" cy="32" r="34" gradientUnits="userSpaceOnUse">
            <stop offset=".65" stopColor="#0A55F5" />
            <stop offset="1" stopColor="#7FAAFF" />
          </radialGradient>
        </defs>
        <path
          fill="url(#sm-grad)"
          d="M32 2a30 30 0 1 1 0 60H6a4 4 0 0 1-4-4V32A30 30 0 0 1 32 2Z"
        />
        <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
          <path className="eye opacity-0" strokeWidth="7" d="M23 20v7" />
          <path className="eye opacity-0" strokeWidth="7" d="M41 20v7" />
          <path
            className="tick opacity-0"
            pathLength={1}
            strokeDasharray="1"
            strokeWidth="6"
            d="M20 40l8 8 18-13"
          />
        </g>
      </svg>

      <p className="word relative z-10 mt-6 text-5xl font-medium tracking-[-0.04em] opacity-0 md:text-6xl">
        Sorted.
      </p>
    </section>
  );
}
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// "cloud" = the tilt each card has in the loose cluster mid-scroll
const cards = [
  { src: "/floating-ui/solid-card.svg", w: 250, h: 128, pos: "left-[0%] top-[24%]", show: false, cloud: -22 },
  { src: "/floating-ui/shops-chip.svg", w: 192, h: 76, pos: "left-[17%] top-[5%]", show: false, tilt: "-rotate-6", cloud: -18 },
  { src: "/receipts/metro-cab.svg", w: 200, h: 230, pos: "left-[3%] top-[56%]", show: false, tilt: "-rotate-6", cloud: 14 },
  { src: "/floating-ui/total-chip.svg", w: 192, h: 76, pos: "left-[0%] top-[34%] md:left-[24%] md:top-[36%]", show: true, cloud: 24 },
  { src: "/floating-ui/spend-chart.svg", w: 216, h: 214, pos: "right-[22%] top-[3%]", show: false, cloud: -4 },
  { src: "/floating-ui/tint-card.svg", w: 220, h: 196, pos: "right-[0%] top-[20%]", show: false, cloud: 12 },
  { src: "/floating-ui/pdf-chip.svg", w: 248, h: 84, pos: "right-[3%] top-[62%]", show: false, cloud: -16 },
  { src: "/floating-ui/scan-toast.svg", w: 286, h: 88, pos: "right-[0%] top-[64%] md:right-[19%] md:top-[70%]", show: true, cloud: -26 },
];

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. page-load entrance (inner ".pop" layers only)
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .fromTo(".eyebrow", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5 })
          .fromTo(
            ".line",
            { yPercent: 110, autoAlpha: 0 },
            { yPercent: 0, autoAlpha: 1, duration: 0.9, stagger: 0.12 },
            "-=0.3"
          )
          .fromTo(".sub", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6 }, "-=0.5")
          .fromTo(".cta", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08 }, "-=0.4")
          .fromTo(".phone-pop", { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0, duration: 1 }, "-=0.6")
          .fromTo(
            ".card-pop",
            { autoAlpha: 0, scale: 0.85, y: 24 },
            { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "back.out(1.4)" },
            "-=0.5"
          );

        // 2. scroll animation. No pin: the stage is CSS-sticky, and the logo
        //    sits further down the page and scrolls up by itself.
        const logo = root.current.querySelector(".logo-target");
        const cardEls = gsap.utils.toArray(".card");

        // card centre WITHOUT its own x/y, so maths is the same at rest or mid-flight
        const restCentre = (el) => {
          const r = el.getBoundingClientRect();
          return {
            x: r.left + r.width / 2 - gsap.getProperty(el, "x"),
            y: r.top + r.height / 2 - gsap.getProperty(el, "y"),
          };
        };

        // where the logo ends up on screen once the sticky stage is released
        // (CSS: bottom-[10svh] of the section, which meets the viewport bottom)
        const finalLogo = () => {
          const r = logo.getBoundingClientRect();
          return {
            x: r.left + r.width / 2,
            y: window.innerHeight * 0.9 - r.height / 2,
          };
        };
        const toLogo = (el) => {
          const f = finalLogo();
          const c = restCentre(el);
          return { x: f.x - c.x, y: f.y - c.y };
        };

        // the timeline is exactly 0 → 1, so positions below are fractions of the scroll
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });

        // headline, subline, buttons and phone go UP
        tl.to(".copy", { y: -260, opacity: 0, duration: 0.3, ease: "power2.in" }, 0)
          .to(".phone", { y: -340, opacity: 0, scale: 0.94, duration: 0.32, ease: "power2.in" }, 0);

        // phase 1: cards shrink, tilt and drift into a loose cluster
        cardEls.forEach((card, i) => {
          tl.to(
            card,
            {
              x: () => toLogo(card).x * 0.35,
              y: () => toLogo(card).y * 0.5,
              scale: 0.6,
              rotation: cards[i].cloud,
              duration: 0.4,
              ease: "power2.out",
            },
            0.05 + i * 0.015
          );
        });

        // phase 2: cards float down to the logo and slip behind it
        cardEls.forEach((card, i) => {
          tl.to(
            card,
            {
              x: () => toLogo(card).x,
              y: () => toLogo(card).y,
              scale: 0.2,
              rotation: 0,
              opacity: 0,
              duration: 0.4,
              ease: "power2.in",
            },
            0.5 + i * 0.02
          );
        });

        // phase 3: a small squash as the logo takes them in, then the thumbs up
        tl.to(logo, { scale: 1.08, duration: 0.025, yoyo: true, repeat: 1, ease: "power1.inOut" }, 0.94)
          .fromTo(
            ".thumb",
            { scale: 0, rotation: -35, autoAlpha: 0, transformOrigin: "20% 90%" },
            { scale: 1, rotation: 0, autoAlpha: 1, duration: 0.06, ease: "back.out(2.4)" },
            0.94
          )
          .to({}, { duration: 0 }, 1); // pin the timeline length to exactly 1
      });

      // reduced motion: nothing sticks, floats or flies. Logo and thumb just sit there.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".eyebrow, .line, .sub, .cta, .phone-pop, .card-pop, .thumb", { autoAlpha: 1 });
      });
    },
    { scope: root }
  );

  return (
    // The section is taller than the screen. That extra height is the scroll
    // distance the animation plays over.
    <section ref={root} className="relative h-[calc(100svh+1100px)] motion-reduce:h-auto">
      {/* sticky stage: stays on screen while you scroll through the section */}
      <div className="sticky top-0 z-10 flex h-svh flex-col items-center overflow-hidden px-4 pt-28 motion-reduce:static md:pt-32">
        {/* copy: goes UP on scroll */}
        <div className="copy relative z-20 mx-auto flex max-w-5xl shrink-0 flex-col items-center text-center">
          <p className="eyebrow font-mono text-xs tracking-wider text-muted uppercase opacity-0">
            Expense reports, without the work
          </p>

          <h1 className="mt-4 text-4xl leading-[1.05] font-medium tracking-[-0.045em] sm:text-5xl md:text-6xl lg:text-[68px]">
            <span className="block overflow-hidden pb-1">
              <span className="line block opacity-0 sm:whitespace-nowrap">
                That pile of receipts?
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="line block text-brand opacity-0">Sorted.</span>
            </span>
          </h1>

          <p className="sub mt-5 max-w-md text-base text-muted opacity-0 md:text-lg">
            Snap your receipts and get a clean monthly expense report.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#download"
              className="cta rounded-full bg-brand px-6 py-3 text-base font-medium text-white opacity-0 shadow-[inset_0_1px_0_rgb(255_255_255/0.45),0_4px_14px_rgb(10_85_245/0.35)] transition-transform hover:-translate-y-px"
            >
              Download app
            </Link>
            <Link
              href="#how"
              className="cta rounded-full px-5 py-3 text-base font-medium text-ink opacity-0 hover:text-brand"
            >
              See how it works ↓
            </Link>
          </div>
        </div>

        {/* phone and cards */}
        <div className="relative mt-4 min-h-0 w-full max-w-4xl flex-1">
          <div className="phone absolute top-0 left-1/2 z-10 -translate-x-1/2">
            <div className="phone-pop opacity-0">
              <Image
                src="/phone/phone-with-screen.png"
                alt="The Sorted app showing a monthly expense report"
                width={840}
                height={1440}
                priority
                className="h-auto w-[280px] md:w-[360px]"
              />
            </div>
          </div>

          {cards.map((c) => (
            <div
              key={c.src}
              aria-hidden="true"
              className={`card absolute z-20 will-change-transform ${c.pos} ${c.show ? "" : "hidden md:block"}`}
              style={{ "--w": `${c.w}px` }}
            >
              <div className="card-pop opacity-0">
                <Image
                  src={c.src}
                  alt=""
                  width={c.w}
                  height={c.h}
                  unoptimized
                  className={`h-auto w-[calc(var(--w)*0.62)] md:w-[var(--w)] ${c.tilt ?? ""}`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* soft fade at the bottom of the screen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-44 bg-gradient-to-t from-page from-55% to-transparent motion-reduce:hidden"
        />
      </div>

      {/* The logo is plain page content at the bottom of the section. It never
          animates: scrolling brings it up the screen, and it sits above the
          stage, so the cards slip behind it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[10svh] left-1/2 z-20 -translate-x-1/2 motion-reduce:relative motion-reduce:bottom-auto motion-reduce:left-auto motion-reduce:mx-auto motion-reduce:my-16 motion-reduce:w-fit motion-reduce:translate-x-0"
      >
        <Image
          src="/logo.svg"
          alt=""
          width={176}
          height={176}
          className="logo-target block h-28 w-28 object-contain drop-shadow-md md:h-44 md:w-44"
        />
        <svg
          viewBox="0 0 24 24"
          className="thumb absolute top-[6%] left-[84%] w-[38%] opacity-0"
          fill="#3F7BFB"
          stroke="#3F7BFB"
          strokeWidth="1.2"
          strokeLinejoin="round"
        >
          <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
        </svg>
      </div>
    </section>
  );
}
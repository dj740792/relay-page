import Image from "next/image";
import Link from "next/link";
import PhoneMockup from "./PhoneMockup";

const cards = [
  {
    src: "/floating-ui/solid-card.svg",
    w: 466,
    h: 244,
    className: "hidden md:block left-[8%] top-[19%] w-66 -rotate-4",
  },
  {
    src: "/floating-ui/shops-chip.svg",
    w: 208,
    h: 152,
    className: "hidden md:block left-[20%] top-[3%] w-44 rotate-2",
  },
  {
    src: "/floating-ui/metro-cab.svg",
    w: 220,
    h: 288,
    className: "hidden md:block left-[20%] top-[60%] w-40 ",
  },
  {
    src: "/floating-ui/total-chip.svg",
    w: 192,
    h: 76,
    className:
      "left-0 top-[27%] w-32 sm:w-36 md:left-[28%] md:top-[46%] md:w-45",
  },
  {
    src: "/floating-ui/spend-chart.svg",
    w: 216,
    h: 214,
    className: "hidden md:block right-[22%] -top-[1%] w-54",
  },

  {
    src: "/floating-ui/sparkline-card.svg",
    w: 226,
    h: 144,
    className: "hidden md:block right-[16%] top-[44%] w-44 rotate-2",
  },
  {
    src: "/floating-ui/scan-toast.svg",
    w: 286,
    h: 88,
    className:
      "right-0 top-[56%] w-48 sm:w-56 md:right-[17%] md:top-[72%] md:w-74",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pt-28 md:pt-36 min-h-screen ">
      <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
        <h1
          className="mt-4 font-medium"
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            letterSpacing: "-0.05em",
            lineHeight: 0.98,
          }}
        >
          <span className="block text-black/80">That pile of receipts?</span>
          <span className="block text-brand">Sorted.</span>
        </h1>

        <p className="mt-2 max-w-lg text-base text-balance text-muted md:text-lg">
          Snap your receipts and get a clean monthly expense report.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="#download"
            className="rounded-full bg-brand px-6 py-3 font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.45),0_4px_14px_rgb(10_85_245/0.35)]"
          >
            Download app
          </Link>
          <Link
            href="#how"
            className="rounded-full px-5 py-3 font-medium hover:text-brand"
          >
            See how it works ↓
          </Link>
        </div>
      </div>

      {/* ---------- Phone and cards ---------- */}
      <div className="relative mx-auto mt-4 h-110 max-w-7xl sm:h-125 md:mt-10 md:h-145  ">
        <div className="absolute inset-0 mask-[linear-gradient(to_bottom,black_72%,transparent)] ">
          <PhoneMockup className="absolute top-0 left-1/2 z-10 w-62.5 -translate-x-1/2 sm:w-72.5 md:w-90" />

          {cards.map((card) => (
            <div
              key={card.src}
              aria-hidden="true"
              className={`absolute z-20 ${card.className}`}
            >
              <Image
                src={card.src}
                alt=""
                width={card.w}
                height={card.h}
                unoptimized
                className="h-auto w-full "
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLayoutEffect, useRef } from "react"


export default function FooterReveal() {
    const contentRef = useRef(null)
    const footerRef = useRef(null)
    const fadeRef = useRef(null)
    const scaleRef = useRef(null)
    const giantRef = useRef(null)

    useLayoutEffect(() => {
        const footer = footerRef.current
        if (!footer) return

        gsap.registerPlugin(ScrollTrigger)

        let context
        let frame
        const build = () => {
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(() => {
                context?.revert()
                context = gsap.context(() => {
                    const fade = fadeRef.current
                    const scale = scaleRef.current
                    const giant = giantRef.current
                    if (!fade || !scale || !giant) return

                    gsap.set(fade, { opacity: 0, willChange: "opacity" })
                    gsap.set(scale, {
                        scale: 0.9,
                        filter: "blur(6px)",
                        transformOrigin: "50% 100%",
                        willChange: "transform, filter",
                    })
                    gsap.set(giant, { yPercent: 60 })

                    gsap.timeline({
                        scrollTrigger: {
                            trigger: contentRef.current,
                            start: "bottom bottom",
                            end: () => `+=${footer.offsetHeight}`,
                            scrub: true,
                        },
                    })
                        .to(fade, { opacity: 1, ease: "none" }, 0)
                        .to(scale, { scale: 1, filter: "blur(0px)", ease: "none" }, 0)
                        .to(giant, { yPercent: 0, ease: "none" }, 0)
                })
                ScrollTrigger.refresh()
            })
        }

        build()
        const observer = new ResizeObserver(build)
        observer.observe(footer)
        window.addEventListener("resize", build)
        return () => {
            observer.disconnect()
            cancelAnimationFrame(frame)
            window.removeEventListener("resize", build)
            context?.revert()
        }
    }, [])

    return (
        <div id="example" className="velocity-footer-reveal">
            <main ref={contentRef} className="content">
                <div className="dossier">
                    <div className="dossier-inner">
                        <p className="kicker">Footer reveal</p>
                        <p className="prompt">Scroll down</p>
                    </div>
                </div>
            </main>

           
            <footer ref={footerRef} className="reveal-footer">
                <div ref={fadeRef} className="footer-fade">
                    <div ref={scaleRef} className="footer-scale">
                        <div className="footer-inner">
                            <div className="footer-brand">
                                <span className="velocity-wordmark">Company</span>
                                <p>
                                    A short line about what you make and who
                                    it is for.
                                </p>
                            </div>

                            <div className="footer-cols">
                                {FOOTER_COLUMNS.map((column) => (
                                    <div
                                        key={column.title}
                                        className="footer-col"
                                    >
                                        <h3>{column.title}</h3>
                                        <ul>
                                            {column.links.map((label) => (
                                                <li key={label}>
                                                    <a href="#">{label}</a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            <div className="footer-legal">
                                <span>
                                    © 2026 Company. All rights reserved.
                                </span>
                                <ul>
                                    {LEGAL_LINKS.map((label) => (
                                        <li key={label}>
                                            <a href="#">{label}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="footer-giant" aria-hidden="true">
                            <span ref={giantRef}>Company</span>
                        </div>
                    </div>
                </div>
            </footer>

            <StyleSheet />
        </div>
    )
}

/**
 * ==============   Content   ================
 */

const FOOTER_COLUMNS = [
    {
        title: "Product",
        links: ["Features", "Pricing", "Integrations", "Updates"],
    },
    {
        title: "Developers",
        links: ["Docs", "API reference", "SDKs", "Changelog"],
    },
    {
        title: "Company",
        links: ["About", "Careers", "Customers", "Blog"],
    },
]

const LEGAL_LINKS = ["Privacy", "Terms", "Security"]

/**
 * ==============   Styles   ================
 */

function StyleSheet() {
    return (
        <style>{`
            /* Classic / stable scrollbar gutters paint the page background beside
               the footer. Against a light footer that reads as a side gap, so
               hide the gutter for this full-bleed reveal. Scroll still works. */
            html:has(#example.velocity-footer-reveal) {
                scrollbar-width: none;
            }

            html:has(#example.velocity-footer-reveal)::-webkit-scrollbar {
                display: none;
                width: 0;
                height: 0;
            }

            #example.velocity-footer-reveal {
                --footer-field: oklch(0.16 0.008 148);
                --footer-ink: var(--foreground);
                --footer-ink-feint: var(--foreground-feint);
                --footer-rule: var(--border);

                position: relative;
                isolation: isolate;
                width: 100%;
                max-width: 100%;
                height: auto;
                overflow-x: clip;
                overflow-y: visible;
                color: var(--foreground);
                background: var(--background);
            }

            .velocity-footer-reveal .content {
                position: relative;
                z-index: 1;
                min-height: 100dvh;
                width: 100%;
                max-width: 100%;
                overflow-x: clip;
                background: var(--background);
            }

            .velocity-footer-reveal .dossier {
                box-sizing: border-box;
                min-height: 100dvh;
                width: 100%;
                max-width: 100%;
                padding: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: repeating-linear-gradient(
                    119deg,
                    color-mix(in srgb, var(--foreground) 12%, transparent) 0 1px,
                    transparent 1px 7px
                );
            }

            /* Layout only: no panel. Labels carry the page bg as tape over
               the dossier stripes. */
            .velocity-footer-reveal .dossier-inner {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 10px;
                text-align: center;
            }

            .velocity-footer-reveal .kicker {
                margin: 0;
                padding: 6px 10px;
                font-family: var(--font-mono);
                font-size: 11px;
                font-weight: 560;
                letter-spacing: 0.11em;
                text-transform: uppercase;
                color: var(--accent);
                background: var(--background);
            }

            .velocity-footer-reveal .prompt {
                margin: 0;
                padding: 8px 14px;
                font-size: clamp(36px, 5.5vw, 56px);
                font-variation-settings: "wght" 720, "opsz" 60;
                letter-spacing: -0.045em;
                line-height: 1;
                text-wrap: balance;
                color: var(--foreground);
                background: var(--background);
            }

            .velocity-footer-reveal .reveal-footer {
                position: sticky;
                bottom: 0;
                z-index: -1;
                width: 100%;
                max-width: 100%;
                margin: 0;
                padding: 0;
                overflow-x: clip;
                background: none;
            }

            .velocity-footer-reveal .footer-fade {
                width: 100%;
                max-width: 100%;
                overflow-x: clip;
                background: var(--footer-field);
                color: var(--footer-ink);
                border-top: 1px solid var(--footer-rule);
            }

            .velocity-footer-reveal .footer-scale {
                width: 100%;
                max-width: 100%;
            }

            .velocity-footer-reveal .footer-inner {
                box-sizing: border-box;
                width: 100%;
                max-width: 1080px;
                margin: 0 auto;
                padding: 72px 28px 24px;
                display: flex;
                flex-direction: column;
                gap: 48px;
            }

            .velocity-footer-reveal .footer-brand {
                display: flex;
                flex-direction: column;
                gap: 16px;
                max-width: 28ch;
                padding-bottom: 40px;
                border-bottom: 1px solid var(--footer-rule);
            }

            /* Match house .logo-text / .velocity-wordmark header recipe. */
            .velocity-footer-reveal .velocity-wordmark {
                font-family: var(--font-sans);
                font-size: 16px;
                font-variation-settings: "wght" 650, "opsz" 80;
                letter-spacing: -0.03em;
                line-height: 1;
                color: var(--footer-ink);
            }

            .velocity-footer-reveal .footer-brand p {
                margin: 0;
                text-wrap: pretty;
                color: var(--footer-ink-feint);
                line-height: 1.45;
                font-size: 16px;
                font-weight: 500;
            }

            .velocity-footer-reveal .footer-cols {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 32px;
                width: 100%;
                padding-bottom: 40px;
                border-bottom: 1px solid var(--footer-rule);
            }

            .velocity-footer-reveal .footer-col {
                display: flex;
                flex-direction: column;
                gap: 14px;
                min-width: 0;
            }

            .velocity-footer-reveal .footer-col h3 {
                margin: 0;
                font-family: var(--font-mono);
                font-size: 11px;
                font-weight: 560;
                letter-spacing: 0.12em;
                text-transform: uppercase;
                color: var(--footer-ink-feint);
            }

            .velocity-footer-reveal .footer-col ul,
            .velocity-footer-reveal .footer-legal ul {
                margin: 0;
                padding: 0;
                list-style: none;
                display: flex;
                flex-direction: column;
                gap: 12px;
            }

            .velocity-footer-reveal .footer-col a,
            .velocity-footer-reveal .footer-legal a {
                color: var(--footer-ink);
                text-decoration: none;
                font-size: 15px;
                font-weight: 560;
            }

            .velocity-footer-reveal .footer-col a:hover,
            .velocity-footer-reveal .footer-legal a:hover {
                color: var(--accent);
            }

            .velocity-footer-reveal .footer-legal {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                justify-content: space-between;
                gap: 12px 24px;
                /* The legal line is a sentence, so it is TASA */
                font-size: 15px;
                letter-spacing: -0.01em;
                color: var(--footer-ink-feint);
            }

            .velocity-footer-reveal .footer-legal a {
                font-family: var(--font-mono);
                font-size: 11px;
                letter-spacing: 0.1em;
                text-transform: uppercase;
                font-weight: 560;
            }

            .velocity-footer-reveal .footer-legal ul {
                flex-direction: row;
                flex-wrap: wrap;
                gap: 8px 24px;
            }

            .velocity-footer-reveal .footer-giant {
                overflow: hidden;
                max-width: 1080px;
                margin: 0 auto;
                padding: 0 20px;
                line-height: 0.8;
            }

            .velocity-footer-reveal .footer-giant span {
                display: block;
                font-size: clamp(72px, 15.5vw, 220px);
                font-variation-settings: "wght" 760, "opsz" 80;
                letter-spacing: -0.06em;
                color: var(--footer-ink);
            }

            @media (max-width: 640px) {
                .velocity-footer-reveal .footer-cols {
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                }

                .velocity-footer-reveal .dossier-inner {
                    padding: 40px 28px;
                }

                .velocity-footer-reveal .footer-inner {
                    padding: 56px 20px 40px;
                    gap: 36px;
                }
            }
        `}</style>
    )
}
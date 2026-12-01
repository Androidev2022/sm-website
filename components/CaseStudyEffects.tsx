"use client";

import { useEffect, useRef, useState } from "react";
import type { JSX } from "react";

/**
 * Shared motion for long-form case study pages (same behaviour as the Tefal page):
 * scroll reveals, hero entrance, cursor tilt + spotlight on `.section-card`,
 * and an ambient glow that trails the pointer.
 *
 * `accentRgb` tints the card spotlight, e.g. "37, 99, 235".
 */
export function CaseStudyEffects({ accentRgb }: { accentRgb: string }) {
    /* Cursor tilt + spotlight on every .section-card (skipped on touch / reduced motion). */
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (window.matchMedia("(hover: none)").matches) return;

        const cards = Array.from(document.querySelectorAll<HTMLElement>(".section-card"));

        const handleMove = (e: MouseEvent) => {
            const card = e.currentTarget as HTMLElement;
            const rect = card.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            card.style.setProperty("--mx", `${px * 100}%`);
            card.style.setProperty("--my", `${py * 100}%`);
            card.style.setProperty("--rx", `${(0.5 - py) * 5}deg`);
            card.style.setProperty("--ry", `${(px - 0.5) * 5}deg`);
        };
        const handleEnter = (e: MouseEvent) => {
            (e.currentTarget as HTMLElement).style.setProperty("--glow-opacity", "1");
        };
        const handleLeave = (e: MouseEvent) => {
            const card = e.currentTarget as HTMLElement;
            card.style.setProperty("--rx", "0deg");
            card.style.setProperty("--ry", "0deg");
            card.style.setProperty("--glow-opacity", "0");
        };

        cards.forEach((c) => {
            c.addEventListener("mousemove", handleMove);
            c.addEventListener("mouseenter", handleEnter);
            c.addEventListener("mouseleave", handleLeave);
        });
        return () => {
            cards.forEach((c) => {
                c.removeEventListener("mousemove", handleMove);
                c.removeEventListener("mouseenter", handleEnter);
                c.removeEventListener("mouseleave", handleLeave);
            });
        };
    }, []);

    /* Ambient glow that trails the pointer across the page. */
    const glowRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (window.matchMedia("(hover: none)").matches) return;

        let targetX = window.innerWidth / 2;
        let targetY = window.innerHeight / 3;
        let currentX = targetX;
        let currentY = targetY;
        let raf = 0;

        const onMove = (e: MouseEvent) => {
            targetX = e.clientX;
            targetY = e.clientY;
        };
        const tick = () => {
            currentX += (targetX - currentX) * 0.12;
            currentY += (targetY - currentY) * 0.12;
            if (glowRef.current) {
                glowRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
            }
            raf = requestAnimationFrame(tick);
        };

        window.addEventListener("mousemove", onMove);
        raf = requestAnimationFrame(tick);
        return () => {
            window.removeEventListener("mousemove", onMove);
            cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <>
            <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
            <style>{`
                .reveal {
                    opacity: 0;
                    transform: translateY(28px);
                    transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
                                transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
                    will-change: opacity, transform;
                }
                .reveal-in { opacity: 1; transform: translateY(0); }

                @keyframes heroFadeUp {
                    from { opacity: 0; transform: translateY(18px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .hero-in { animation: heroFadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) both; }

                .section-card {
                    --rx: 0deg; --ry: 0deg; --mx: 50%; --my: 50%; --glow-opacity: 0;
                    position: relative;
                    transform: perspective(1000px) rotateX(var(--rx)) rotateY(var(--ry));
                    transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
                }
                .section-card::after {
                    content: "";
                    position: absolute;
                    inset: 0;
                    border-radius: inherit;
                    background: radial-gradient(360px circle at var(--mx) var(--my), rgba(${accentRgb}, 0.10), transparent 62%);
                    opacity: var(--glow-opacity);
                    transition: opacity 0.3s ease;
                    pointer-events: none;
                    z-index: 1;
                }

                .cursor-glow {
                    position: fixed;
                    top: 0; left: 0;
                    width: 480px; height: 480px;
                    margin-left: -240px; margin-top: -240px;
                    border-radius: 9999px;
                    background: radial-gradient(circle, rgba(76, 95, 234, 0.10) 0%, rgba(${accentRgb}, 0.06) 45%, transparent 72%);
                    pointer-events: none;
                    z-index: 0;
                    will-change: transform;
                }

                @media (prefers-reduced-motion: reduce) {
                    .reveal, .hero-in {
                        opacity: 1 !important;
                        transform: none !important;
                        animation: none !important;
                        transition: none !important;
                    }
                    .section-card { transform: none !important; }
                    .cursor-glow { display: none; }
                }
            `}</style>
        </>
    );
}

/** Fades and lifts its content in the first time it scrolls into view. */
export function Reveal({
    children,
    className = "",
    delay = 0,
    style,
    as: Tag = "div",
}: {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    style?: React.CSSProperties;
    as?: keyof JSX.IntrinsicElements;
}) {
    const ref = useRef<HTMLElement>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        // Reduced-motion users see content immediately via the CSS override above.
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const Comp = Tag as React.ElementType;
    return (
        <Comp
            ref={ref}
            className={`reveal ${inView ? "reveal-in" : ""} ${className}`}
            style={{ ...style, transitionDelay: inView ? `${delay}ms` : "0ms" }}
        >
            {children}
        </Comp>
    );
}

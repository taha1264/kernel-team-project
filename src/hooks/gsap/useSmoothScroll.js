import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "../../configs/gsap";

let lenisInstance = null;
const getLenis = () => lenisInstance;

const useSmoothScroll = () => {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const lenis = new Lenis({
            duration: 1.8,
            wheelMultiplier: 0.7,
            touchMultiplier: 1,
            smoothWheel: true,
            easing: (t) => 1 - Math.pow(1 - t, 4),
            prevent: (node) =>
                node.closest("[data-lenis-prevent], .fixed.inset-0, .overflow-y-auto, .ps") !== null,
        });
        lenisInstance = lenis;

        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(tick);
            lenis.destroy();
            if (lenisInstance === lenis) lenisInstance = null;
        };
    }, []);
};

export { useSmoothScroll, getLenis };
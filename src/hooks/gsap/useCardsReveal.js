import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../../configs/gsap";

const useCardsReveal = (listRef, dep) => {
    useGSAP(() => {
        const list = listRef.current;
        const cards = list ? Array.from(list.children) : [];
        if (!cards.length) return;

        const mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
            gsap.set(cards, {
                autoAlpha: 0,
                y: 80,
                scale: 0.94,
                rotateX: -10,
                transformPerspective: 900,
                transformOrigin: "50% 100%",
                transition: "none",
            });

            ScrollTrigger.batch(cards, {
                start: "top 90%",
                once: true,
                onEnter: (batch) =>
                    gsap.to(batch, {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        rotateX: 0,
                        duration: 0.9,
                        ease: "power3.out",
                        stagger: 0.12,
                        overwrite: true,
                        onComplete: () =>
                            gsap.set(batch, {
                                clearProps: "transition,transform,opacity,visibility",
                            }),
                    }),
            });
        });

        return () => mm.revert();
    }, { scope: listRef, dependencies: [dep], revertOnUpdate: true });
};

export { useCardsReveal };
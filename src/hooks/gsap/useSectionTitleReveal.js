import { gsap, useGSAP, MOTION_OK } from "../../configs/gsap";

const useSectionTitleReveal = (wrapRef) => {
    useGSAP(() => {
        const wrap = wrapRef.current;
        if (!wrap) return;

        const [title, subtitle] = wrap.children;

        const mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
            gsap.timeline({
                scrollTrigger: { trigger: wrap, start: "top 88%", once: true },
            })
                .fromTo(
                    title,
                    { y: 56, autoAlpha: 0, clipPath: "inset(0% 0% 100% 0%)" },
                    {
                        y: 0,
                        autoAlpha: 1,
                        clipPath: "inset(0% 0% 0% 0%)",
                        duration: 1,
                        ease: "power4.out",
                        clearProps: "clipPath,transform,opacity,visibility",
                    }
                )
                .fromTo(
                    subtitle,
                    { y: 24, autoAlpha: 0 },
                    {
                        y: 0,
                        autoAlpha: 1,
                        duration: 0.8,
                        ease: "power3.out",
                        clearProps: "transform,opacity,visibility",
                    },
                    "-=0.6"
                );
        });

        return () => mm.revert();
    }, { scope: wrapRef });
};

export { useSectionTitleReveal };
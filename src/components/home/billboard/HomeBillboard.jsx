import { useRef } from "react";
import { MarqueeContent } from "./billboardContent/MarqueeContent";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../../../configs/gsap";

const HomeBillboard = () => {

    const wrapRef = useRef(null)
    const bandRef = useRef(null)
    const trackRef = useRef(null)

    useGSAP(() => {
        const mm = gsap.matchMedia()

        mm.add(MOTION_OK, () => {
            const items = gsap.utils.toArray(trackRef.current.children)
            if (!items.length) return

            const itemWidth = () => parseFloat(getComputedStyle(items[0]).width)

            const loop = gsap.fromTo(
                items,
                { x: 0 },
                { x: () => -itemWidth(), duration: 20, ease: "none", repeat: -1 }
            )
            loop.pause()

            const remeasure = () => loop.invalidate()
            ScrollTrigger.addEventListener("refresh", remeasure)

            const skewTo = gsap.quickTo(trackRef.current, "skewX", { duration: 0.4, ease: "power3.out" })

            const st = ScrollTrigger.create({
                trigger: wrapRef.current,
                start: "top bottom",
                end: "bottom top",
                onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
                onUpdate: (self) => {
                    const velocity = gsap.utils.clamp(-3000, 3000, self.getVelocity())
                    const boost = 1 + Math.min(Math.abs(velocity) / 220, 7)

                    gsap.to(loop, { timeScale: self.direction * boost, duration: 0.25, ease: "power2.out", overwrite: true })
                    skewTo(gsap.utils.clamp(-8, 8, velocity / -300))
                },
            })
            if (st.isActive) loop.play()

            const settle = () => {
                gsap.to(loop, { timeScale: 1, duration: 1.1, ease: "power2.out", overwrite: true })
                skewTo(0)
            }
            ScrollTrigger.addEventListener("scrollEnd", settle)

            gsap.fromTo(
                bandRef.current,
                { rotate: 3 },
                {
                    rotate: -2,
                    ease: "none",
                    scrollTrigger: {
                        trigger: wrapRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 0.6,
                    },
                }
            )

            return () => {
                ScrollTrigger.removeEventListener("refresh", remeasure)
                ScrollTrigger.removeEventListener("scrollEnd", settle)
                gsap.set(trackRef.current, { clearProps: "transform" })
            }
        })

        return () => mm.revert()
    }, { scope: wrapRef })

    return (
        <div ref={wrapRef} className="my-[5%] w-full">
            <div ref={bandRef}>
                <section className="relative mx-auto w-full -rotate-3 overflow-hidden bg-[#3772FF]">

                    <div 
                        ref={trackRef}
                        className="
                            w-max mx-auto
                            flex flex-nowrap items-center justify-center 
                            overflow-hidden text-white
                        "
                    >
                        <MarqueeContent />
                        <MarqueeContent />
                        <MarqueeContent />
                        <MarqueeContent />
                        <MarqueeContent />
                        <MarqueeContent />
                        <MarqueeContent />
                        <MarqueeContent />
                        <MarqueeContent />
                    </div>
                </section>
            </div>
        </div>
    )
}

export {HomeBillboard}
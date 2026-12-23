import { useRef } from "react"
import { Outlet } from "react-router-dom"
import { Header } from "./layout/header/Header"
import { Footer } from "./layout/footer/Footer"
import { gsap, useGSAP, MOTION_OK } from "../../configs/gsap";
import { useSmoothScroll } from "../../hooks/gsap/useSmoothScroll";

const LandingLayout = () => {

    const layoutRef = useRef(null);

    useSmoothScroll();

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add(MOTION_OK, () => {
            gsap.from("#head-of-layout", {
                y: -48,
                autoAlpha: 0,
                duration: 0.9,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
            });
        });

        return () => mm.revert();
    }, { scope: layoutRef });

    return (

        <div ref={layoutRef} className="relative overflow-x-clip">

            {/* header */}
            <Header />

            {/* content */}
            <Outlet />

            {/* footer */}
            <Footer />
        </div>
    )
}

export {LandingLayout}
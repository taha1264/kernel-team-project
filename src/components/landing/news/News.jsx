import { useRef } from "react"
import { NewsContent } from "./content/NewsContent"
import { NewsHeader } from "./header/NewsHeader"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
const News = () => {

    const layoutRef = useRef(null);

    useGSAP(() => {
    gsap.from(layoutRef.current, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    });
}, { scope: layoutRef });

    return (
        <div ref={layoutRef}>

            {/* header */}
            <NewsHeader />

            {/* content */}
            <NewsContent />
        </div>
    )
}

export {News}
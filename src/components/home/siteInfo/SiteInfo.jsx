import { useQuery } from "@tanstack/react-query"
import { getLandingReport } from "../../../services/api/get-data/LandingReport"
import { LandingAboutSiteInfo } from "./aboutUs/LandingAboutSiteInfo"
import { LandingNewCoursesRoute } from "./newCourses/LandingNewCoursesRoute"
import { LandingStudentPanel } from "./studentPanel/LandingStudentPanel"
import toast from "react-hot-toast"
import { useEffect, useRef } from "react"
import { useTranslation } from "react-i18next"
import { gsap, useGSAP, MOTION_OK } from "../../../configs/gsap"

const SiteInfo = () => {

    const { t, i18n } = useTranslation()

    const rootRef = useRef(null)

    const {data , isPending , isError} = useQuery({
        queryKey:["landingReport"],
        queryFn:getLandingReport,
    }) 

    useEffect(() => {
        if (isError) toast.error(t("homeSiteInfo.error")) 
    }, [isPending , isError , t])

    useGSAP(() => {
        const cards = Array.from(rootRef.current?.children ?? [])
        if (cards.length < 3) return

        const side = i18n.dir() === "rtl" ? 1 : -1

        const mm = gsap.matchMedia()
        mm.add(MOTION_OK, () => {
            const [first, middle, last] = cards

            gsap.timeline({
                defaults: { duration: 1.1, ease: "power3.out" },
                scrollTrigger: { trigger: rootRef.current, start: "top 85%", once: true },
            })
                .from(first,  { x: side * 160,  rotate: side * 4,  autoAlpha: 0 })
                .from(last,   { x: -side * 160, rotate: -side * 4, autoAlpha: 0 }, "<")
                .from(middle, { y: 140, scale: 0.9, autoAlpha: 0 }, "<0.15")
                .set(cards, { clearProps: "transform,opacity,visibility" })

            const picture = middle.querySelector("img.absolute")
            if (picture) {
                gsap.to(picture, {
                    y: -24,
                    ease: "none",
                    scrollTrigger: {
                        trigger: rootRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true,
                    },
                })
            }
        })

        return () => mm.revert()
    }, { scope: rootRef, dependencies: [i18n.language], revertOnUpdate: true })

    return (
        <div ref={rootRef} className="w-[90%] h-fit mx-auto flex flex-wrap justify-center items-center gap-5" dir={i18n.dir()}>

            {/* student panel */}
            <LandingStudentPanel />

            {/* new courses */}
            <LandingNewCoursesRoute />

            {/* about us */}
            <LandingAboutSiteInfo landingReport={data} isPending={isPending}/>
        </div>
    )
}

export {SiteInfo}
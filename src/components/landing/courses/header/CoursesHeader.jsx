import arrowIcon from "../../../../assets/icons/courses/arrow-down-double-stroke-rounded 3.svg"
import star1Icon from "../../../../assets/icons/news/Star 1.svg"
import star2Icon from "../../../../assets/icons/news/Star 2.svg"
import glassyIcon from "../../../../assets/icons/courses/3d-glassy-twisted-line-2 1.svg"
import { useRef } from "react"
import { useTranslation } from "react-i18next"
import { gsap, useGSAP, MOTION_OK } from "../../../../configs/gsap"
import { scrollToTarget } from "../../../../hooks/gsap/scrollToTarget"

const CoursesHeader = () => {

    const { t, i18n } = useTranslation()

    const headerRef = useRef(null)

    useGSAP(() => {
        const mm = gsap.matchMedia()

        mm.add(MOTION_OK, () => {

            // intro
            gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.15 })
                .from("[data-courses-title]", {
                    yPercent: 115,
                    rotate: 4,
                    transformOrigin: "50% 100%",
                    duration: 1.1,
                })
                .from(".floating-icon", {
                    scale: 0,
                    autoAlpha: 0,
                    duration: 1.1,
                    ease: "back.out(2.2)",
                    stagger: 0.15,
                }, 0.3)
                .from("[data-courses-subtitle]", { y: 24, autoAlpha: 0, duration: 0.9 }, 0.4)
                .from("[data-courses-list]", { y: 18, autoAlpha: 0, duration: 0.8 }, 0.7)
                .from("[data-courses-arrow]", { autoAlpha: 0, duration: 0.8 }, 0.9)

            gsap.utils.toArray(".floating-icon").forEach((icon) => {
                gsap.to(icon, {
                    x: gsap.utils.random(-30, 30),
                    y: gsap.utils.random(-30, 30),
                    rotation: gsap.utils.random(-20, 20),
                    duration: gsap.utils.random(2, 4),
                    ease: "sine.inOut",
                    repeat: -1,
                    yoyo: true,
                })
            })

            gsap.to("[data-courses-bob]", {
                y: 7,
                duration: 0.9,
                ease: "sine.inOut",
                repeat: -1,
                yoyo: true,
                delay: 1.4,
            })

            gsap.to(headerRef.current, {
                opacity: 0.1,
                ease: "none",
                scrollTrigger: {
                    trigger: headerRef.current,
                    start: "top 12%",
                    end: "bottom top",
                    scrub: 0.6,
                },
            })
        })

        return () => mm.revert()
    }, { scope: headerRef })

    const toTheCourseList = () => scrollToTarget("coursesWrapper")

    return (
        <div ref={headerRef} className="w-[90%] mx-auto my-17 flex flex-col gap-5" dir={i18n.dir()}>

            <div className="flex items-center gap-3 md:text-5xl text-3xl mx-auto transition-all">
                <img src={star2Icon} className="floating-icon absolute  w-8 h-6 button-90 left-120" />

                <h1 className="overflow-hidden py-[0.15em] -my-[0.15em]">
                    <span data-courses-title className="inline-block">{t("courses.header.title")}</span>
                </h1>
            </div>

            <span className="md:w-130 w-fit m-auto text-[#787878] text-center md:text-xl text-2xl transition-all">
                <img src={glassyIcon} className="floating-icon absolute w-17 h-15 right-100 " />
                <span data-courses-subtitle className="inline-block">{t("courses.header.subtitle")}</span>
            </span>

            <div onClick={toTheCourseList} className="w-fit mx-auto my-2 text-sm text-center text-[#787878] md:block hidden  mb">
                <span data-courses-list className="inline-block">{t("courses.header.list")}</span>
                <img src={star1Icon} className="floating-icon absolute  w-5 h-4 left-130 " />
            </div>

            <div data-courses-arrow className="w-fit mx-auto">
                <img data-courses-bob src={arrowIcon} className="w-5 h-4" />
            </div>
        </div>
    )
}

export {CoursesHeader}
import { useRef } from "react"
import { Link } from "react-router-dom"
import headerIcon from "../../../assets/icons/homeHeader/code-circle-stroke-rounded 1.svg"
import { useTranslation } from "react-i18next"
import { gsap, useGSAP, MOTION_OK } from "../../../configs/gsap"


const Word = ({ as: Tag = "span", className = "", children }) => (
    <Tag className={`inline-block shrink-0 overflow-hidden align-bottom py-[0.15em] -my-[0.15em] ${className}`}>
        <span data-hero-word className="inline-block">{children}</span>
    </Tag>
)

const HomeHeader = () => {

    const { t, i18n } = useTranslation()

    const heroRef = useRef(null)

    useGSAP(() => {
        const mm = gsap.matchMedia()

        mm.add(MOTION_OK, () => {

            // intro
            gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.15 })
                .from("[data-hero-word]", {
                    yPercent: 115,
                    rotate: 5,
                    transformOrigin: "50% 100%",
                    duration: 1.1,
                    stagger: 0.08,
                })
                .from("[data-hero-icon]", {
                    scale: 0,
                    rotate: -200,
                    duration: 1.2,
                    ease: "elastic.out(1, 0.55)",
                }, 0.3)
                .from("[data-hero-sub]", { y: 24, autoAlpha: 0, duration: 0.8 }, 1)
                .from("[data-hero-cta]", {
                    y: 30,
                    scale: 0.7,
                    autoAlpha: 0,
                    duration: 1,
                    ease: "back.out(2.2)",
                }, 1.15)

            gsap.to(heroRef.current, {
                y: -70,
                opacity: 0.1,
                ease: "none",
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: "top 12%",
                    end: "bottom top",
                    scrub: 0.6,
                },
            })
        })

        return () => mm.revert()
    }, { scope: heroRef })

    return (
        <div
            ref={heroRef}
            className="w-full max-w-full px-4 mx-auto my-17 flex flex-col items-center gap-5"
            dir={i18n.dir()}
        >

            <div className="flex flex-wrap items-center justify-center gap-3 md:text-5xl text-3xl mx-auto transition-all">
                <Word as="h1" className="md:text-nowrap text-center">{t("homeHeader.title")}</Word>

                <div
                    data-hero-icon
                    className="
                        md:w-13 md:h-13 w-8 h-8
                        dark:bg-gray-600
                        shadow-[0_5px_7px_#ccc] rounded-full
                        flex justify-center items-center
                    "
                >
                    <img src={headerIcon} alt="" className="w-[60%]" />
                </div>
                <Word as="h1">{t("homeHeader.topic")}</Word>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 md:text-5xl text-3xl w-fit max-w-full mx-auto transition-all">
                <Word>{t("homeHeader.levels.from")}</Word>
                <Word as="h1" className="text-[#3772FF]">
                    {t("homeHeader.levels.beginner")}
                </Word>
                <Word>{t("homeHeader.levels.to")}</Word>
                <Word as="h1" className="text-[#FF4242]">
                    {t("homeHeader.levels.professional")}
                </Word>
                <Word>!</Word>
            </div>

            <div data-hero-sub className="max-w-xl mx-auto">
                <span className="block text-[#787878] md:text-xl text-sm transition-all text-center">
                    {t("homeHeader.subtitle")}
                </span>
            </div>

            <div data-hero-cta className="w-fit mx-auto">
                <Link
                    to={"/courses"}
                    className="
                        block text-center md:text-xl text-sm text-white
                        bg-[#3772FF] hover:bg-[#0651ff]
                        w-fit md:px-5 md:py-2.5 px-2.5 py-1.75
                        rounded-4xl
                        transition-all
                    "
                >
                    {t("homeHeader.startButton")}
                </Link>
            </div>
        </div>
    )
}

export {HomeHeader}
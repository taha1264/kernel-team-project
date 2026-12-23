import arrowIcon from "../../../../assets/icons/courses/arrow-down-double-stroke-rounded 3.svg"
import star1Icon from "../../../../assets/icons/news/Star 1.svg"
import star2Icon from "../../../../assets/icons/news/Star 2.svg"
import glassyIcon from "../../../../assets/icons/news/3d-glassy-gradient-crisscross-form 1.svg"
import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { useTranslation } from "react-i18next"

const NewsHeader = () => {

    const { t, i18n } = useTranslation()

    const headerRef = useRef(null)

    useGSAP(() => {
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
    }, { scope: headerRef })


    const toTheCourseList = () => {
        document.getElementById("coursesWrapper")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    }

    return (
        <div ref={headerRef} className="w-[90%] mx-auto my-17 flex flex-col gap-5" dir={i18n.dir()}>

            <div className="flex items-center gap-3 md:text-5xl text-3xl mx-auto transition-all">
                <img src={star2Icon} className="floating-icon absolute  w-8 h-6 button-80 left-120" />
                <h1>{t("news.header.title")}</h1>
            </div>

            <span className="md:w-130 w-fit m-auto text-[#787878] text-center md:text-xl text-sm transition-all">
                <img src={glassyIcon} className="floating-icon absolute  w-23 h-15 right-90 " />
                {t("news.header.subtitle")}
            </span>

            <div onClick={toTheCourseList} className="w-fit mx-auto my-2 text-sm text-center text-[#787878] md:block hidden  mb">
                {t("news.header.list")}
            <img src={star1Icon} className="floating-icon absolute  w-5 h-4 left-130 " />

            </div>
            <>
            <img src={arrowIcon} className=" w-5 h-4 m-auto" />
            </>
        </div>
    )
}

export {NewsHeader}
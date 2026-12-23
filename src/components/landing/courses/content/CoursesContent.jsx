import { useEffect, useRef, useState } from "react"
import { CoursesList } from "./coursesList/CoursesList"
import { CoursesFilter } from "./filter/CoursesFilter"
import { CoursesPagination } from "./pagination/CoursesPagination"
import { CoursesSort } from "./sort/CoursesSort"
import { useTranslation } from "react-i18next"
import { gsap, useGSAP, MOTION_OK } from "../../../../configs/gsap"

const CoursesContent = () => {

    const { i18n } = useTranslation()

    const rootRef = useRef(null)

    const [coursesStyleType, setCoursesStyleType] = useState(false)

    useEffect(() => {
        const media = window.matchMedia("(max-width: 1180px)")

        const handleResponsive = (event) => {
            if (event.matches) {
                setCoursesStyleType(false)
            }
        }

        handleResponsive(media)

        media.addEventListener("change" , handleResponsive)

        return () => {
            media.removeEventListener("change" , handleResponsive)
        }
    }, [coursesStyleType])


    useGSAP(() => {
        const root = rootRef.current
        if (!root) return

        const side = i18n.dir() === "rtl" ? -1 : 1

        const mm = gsap.matchMedia()

        mm.add(MOTION_OK, () => {
            const sort = root.querySelector("[data-courses-sort]")
            if (!sort) return

            gsap.from(sort, {
                y: -26,
                autoAlpha: 0,
                duration: 0.9,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
                scrollTrigger: { trigger: root, start: "top 80%", once: true },
            })
        })

        mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
            const panel = root.querySelector("[data-filter-panel]")
            if (!panel) return

            const sections = Array.from(panel.children)
            const targets = [panel, ...sections]


            gsap.set(targets, { transition: "none" })

            gsap.timeline({
                defaults: { ease: "power3.out" },
                scrollTrigger: { trigger: root, start: "top 80%", once: true },
            })
                .from(panel, {
                    x: side * 90,
                    autoAlpha: 0,
                    duration: 1.1,
                })
                .from(sections, {
                    y: 22,
                    autoAlpha: 0,
                    duration: 0.7,
                    stagger: 0.08,
                }, 0.35)
                .set(targets, { clearProps: "transition,transform,opacity,visibility" })
        })

        return () => mm.revert()
    }, { scope: rootRef, dependencies: [i18n.language], revertOnUpdate: true })

    return (
        <div 
            ref={rootRef}
            className="w-[96%] h-fit py-5 flex justify-center gap-5 rounded-4xl border-4 border-(--color-Footer) mx-auto relative" 
            dir={i18n.dir()}
        >
            
            {/* right */}
            <div id="coursesWrapper" className="w-[77%]">

                {/* sort */}
                <div data-courses-sort>
                    <CoursesSort coursesStyleType={coursesStyleType} setCoursesStyleType={setCoursesStyleType}/>
                </div>

                {/* courses list */}
                <CoursesList  coursesStyleType={coursesStyleType}/>

                {/* pagination */}
                <CoursesPagination />
            </div>

            {/* left */}
            <CoursesFilter />
        </div>
    )
}

export {CoursesContent}
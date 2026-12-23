import { useEffect } from "react"
import { CoursesHeader } from "./header/CoursesHeader"
import { CoursesContent } from "./content/CoursesContent"
import { ScrollTrigger } from "../../../configs/gsap"

const Courses = () => {


    useEffect(() => {
        let timer
        const observer = new ResizeObserver(() => {
            clearTimeout(timer)
            timer = setTimeout(() => ScrollTrigger.refresh(), 200)
        })
        observer.observe(document.body)

        return () => {
            clearTimeout(timer)
            observer.disconnect()
        }
    }, [])


    return (
        <div>

            {/* header */}
            <CoursesHeader />

            {/* content */}
            <CoursesContent />
        </div>
    )
}

export {Courses}
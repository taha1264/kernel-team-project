import { Fragment, useEffect, useRef } from "react"
import { ListsPagination } from "../../../../common/pagination/ListsPagination"
import { useDispatch, useSelector } from "react-redux"
import { setPageNumber } from "../../../../../hooks/redux/PaginationSlice"
import { gsap, useGSAP, MOTION_OK } from "../../../../../configs/gsap"
import { scrollToTarget } from "../../../../../hooks/gsap/scrollToTarget"

const CoursesPagination = () => {

    const dispatch = useDispatch()

    const paginationRef = useRef(null)

    const totalPages = useSelector((state) => state.pagination.totalPages)

    const courseFilter = useSelector((state) => state.courseFilter)

    const hasPages = totalPages !== 0

    const handlePageClick = (event) => {
        dispatch(setPageNumber(event.selected + 1))

        scrollToTarget("coursesWrapper")
    };

    useEffect(() => {
        dispatch(setPageNumber(1))
    }, [courseFilter , dispatch])

    useGSAP(() => {
        const el = paginationRef.current
        if (!el) return

        const mm = gsap.matchMedia()
        mm.add(MOTION_OK, () => {
            gsap.from(el, {
                y: 36,
                autoAlpha: 0,
                duration: 0.9,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
                scrollTrigger: { trigger: el, start: "top 98%", once: true },
            })
        })

        return () => mm.revert()
    }, { dependencies: [hasPages], revertOnUpdate: true })

    return (
        <Fragment>
            {hasPages && <div ref={paginationRef}>
                <ListsPagination
                    handlePageClick={handlePageClick}
                    pageCount={totalPages}
                />
            </div>}
        </Fragment>
    )
}

export {CoursesPagination}
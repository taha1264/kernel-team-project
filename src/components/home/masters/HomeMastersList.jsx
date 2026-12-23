import { PeopleLoading } from "../../common/loading/Loading"
import { useQuery } from "@tanstack/react-query"
import { MastersPackage } from "./mastersPackage/MastersPackage"
import { getAllTeachers } from "../../../services/api/get-data/GetAllTeachers"
import { useEffect, useRef } from "react"
import toast from "react-hot-toast"
import { useTranslation } from "react-i18next"
import { gsap, useGSAP, MOTION_OK } from "../../../configs/gsap"
import { useSectionTitleReveal } from "../../../hooks/gsap/useSectionTitleReveal"

const HomeMastersList = () => {

    const { t, i18n } = useTranslation()

    const {data , isPending , isError} = useQuery({
        queryKey:["allTeachersList"],
        queryFn:getAllTeachers,
    }) 

    useEffect(() => {
        if (isError) toast.error(t("homeMasters.error")) 
        console.log(data)
    }, [isPending , isError , data , t])

    const titleRef = useRef(null)
    const podiumRef = useRef(null)

    useSectionTitleReveal(titleRef)

    useGSAP(() => {
        const podium = podiumRef.current
        if (!podium || !data?.length) return

        const gold = podium.querySelector("[data-podium='gold']")
        const sides = Array.from(podium.querySelectorAll("[data-podium='silver'], [data-podium='bronze']"))
        if (!gold && !sides.length) return

        const mm = gsap.matchMedia()
        mm.add(MOTION_OK, () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: podium,
                    start: "top 92%",
                    end: "top 40%",
                    scrub: 0.8,
                    invalidateOnRefresh: true,
                },
            })

            if (sides.length) {
                tl.from(sides, {
                    y: 150,
                    autoAlpha: 0,
                    rotate: (i) => (i === 0 ? -6 : 6),
                    duration: 1,
                    stagger: 0.15,
                    ease: "power3.out",
                })
            }
            if (gold) {
                tl.from(gold, {
                    y: 230,
                    autoAlpha: 0,
                    scale: 0.8,
                    duration: 1.2,
                    ease: "back.out(1.4)",
                }, 0.4)
            }
        })

        return () => mm.revert()
    }, { scope: podiumRef, dependencies: [data?.length], revertOnUpdate: true })

    // const topThree = [...data].sort((a , b) => b.rate - a.rate).slice(0 , 3)
    // console.log(topThree)

    return (
        <div className="w-full h-fit flex flex-col items-center gap-20 my-30" dir={i18n.dir()}>
            
            <div ref={titleRef} className="flex flex-col items-center gap-4">
                <h1 className="text-4xl font-bold">
                    {t("homeMasters.title")}
                </h1>
                <span className="text-[#787878]">
                    {t("homeMasters.subtitle")}
                </span>
            </div>

            {isPending && <PeopleLoading count={3} />}

            <div ref={podiumRef} className="flex flex-wrap justify-center items-end gap-25">
                {data?.map((item , index) => (
                    index === 0 ? 
                    <div key={item?.teacherId} data-podium="gold" className="md:order-2 order-2">
                        <MastersPackage mastersInfo={item} medal={"🥇"} style={"scale-120"}/>
                    </div> :
                    index === 1 ?
                    <div key={item?.teacherId} data-podium="silver" className="md:order-1 order-2">
                        <MastersPackage mastersInfo={item} medal={"🥈"} style={""}/>
                    </div> :
                    index === 2 &&
                    <div key={item?.teacherId} data-podium="bronze" className="order-3">
                        <MastersPackage mastersInfo={item} medal={"🥉"} style={""}/>
                    </div>
                ))}
            </div>
        </div>
    )
}

export {HomeMastersList}
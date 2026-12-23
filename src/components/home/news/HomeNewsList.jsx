import { CardsLoading } from "../../common/loading/Loading"
import { useQuery } from "@tanstack/react-query"
import { Fragment, useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"
import { getNewsFilterPage } from "../../../services/api/get-data/GetNews"
import { NewsPackage } from "../../common/newsPackage/NewsPakage"
import { useTranslation } from "react-i18next"
import { useSectionTitleReveal } from "../../../hooks/gsap/useSectionTitleReveal"
import { useCardsReveal } from "../../../hooks/gsap/useCardsReveal"

const HomeNewsList = () => {

    const { t, i18n } = useTranslation()

    const [RowsOfPage] = useState(4)

    const params ={
        RowsOfPage : RowsOfPage? RowsOfPage : undefined,
    }

    const {data , isPending , isError} = useQuery({
        queryKey:["getNewsFilterPage" , params],
        queryFn: () => getNewsFilterPage(params),
    })

    useEffect(() => {
        if (isError) toast.error(t("homeNews.error"))
    }, [isError , data , t])

    const titleRef = useRef(null)
    const listRef = useRef(null)

    useSectionTitleReveal(titleRef)
    useCardsReveal(listRef, data?.news?.length)

    return (
        <Fragment>

            {/* title */}
            <div ref={titleRef} className="flex flex-col items-center gap-4 mt-30 ">
                <h1 className="text-4xl font-bold">
                    {t("homeNews.title")}
                </h1>
                <span className="text-[#787878]">
                    {t("homeNews.subtitle")}
                </span>
            </div>

            {isPending && <CardsLoading count={3} />}
            <div 
                ref={listRef}
                dir={i18n.dir()}
                className={`
                    w-full h-max mt-6 mb-25 
                    flex flex-row
                    flex-wrap gap-5 
                    justify-center items-center
                `}
            >
                {data?.news?.map((news) => (
                    <NewsPackage key={news?.id} newsDetail={news}/>
                ))}
            </div>
        </Fragment>
    )
}

export {HomeNewsList}
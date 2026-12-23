import { useEffect } from "react"
import ReactAwesomeStars from "react-awesome-stars-rating"
import toast from "react-hot-toast"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addNewsRate } from "../../../../services/api/post-data/AddRate"
import starIcon from "../../../../assets/icons/courses/star.svg"
import { useTranslation } from "react-i18next"
import DescriptionBlocks from "../../../common/descriptionBlocks/DescriptionBlocks"
import { getErrorMessage } from "../../../../services/interceptor/getErrorMessage";

export const NewsDetailContent = ({newsData}) => {

    const { t, i18n } = useTranslation()

    const queryClient = useQueryClient()

    const rateMutation = useMutation({
        mutationFn: addNewsRate,
        onSuccess: () => {
            toast.success(t("newsDetail.content.rateSuccess"))
            queryClient.invalidateQueries({ queryKey: ["newsList"] })
        },
        onError: (error) => {
            toast.error(`${t("comments.problem")} ${getErrorMessage(error)}`)
        },
    })

    useEffect(() => {
        if (rateMutation.isPending) toast(t("newsDetail.content.ratePending"))
    }, [rateMutation])

    const handleRating = (value) => {
        const data = {
            NewsId: newsData?.id,
            RateNumber: value,
        }

        rateMutation.mutate(data)
    }

    return (
        <article dir={i18n.dir()} className="flex flex-col gap-6 text-sm leading-7 w-full lg:w-167">

            <DescriptionBlocks value={newsData?.describe} />

            <div dir={i18n.dir()} className="flex items-center gap-2">
                <div className="flex flex-row items-center gap-1">

                    <div title={t("newsDetail.content.averageRate")} className="flex items-start text-sm">
                        (<p className="w-10 truncate" dir="ltr">{newsData?.newsRate?.avg}</p>
                        <img src={starIcon} className="w-4 mr-0.5" />)
                    </div>

                    <ReactAwesomeStars
                        count={5}
                        value={newsData?.currentUserRateNumber == null ? 0 : newsData?.currentUserRateNumber}
                        onChange={(value) => handleRating(value)}
                        readOnly={newsData?.currentUserRateNumber != null && true}
                        size={24}
                        isHalf={true}
                        emptyIcon={<i className="far fa-star"></i>}
                        halfIcon={<i className="fa fa-star-half-alt"></i>}
                        filledIcon={<i className="fa fa-star"></i>}
                        activeColor="#ffd700"
                    />
                </div>
                <span>{t("newsDetail.content.rateIt")}</span>
            </div>
        </article>
    )
}
export default NewsDetailContent
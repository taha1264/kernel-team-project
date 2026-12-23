import ReactAwesomeStars from "react-awesome-stars-rating"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addCourseRate } from "../../../../services/api/post-data/AddRate"
import toast from "react-hot-toast"
import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import starIcon from "../../../../assets/icons/courses/star.svg"
import DescriptionBlocks from "../../../common/descriptionBlocks/DescriptionBlocks"
import { getErrorMessage } from "../../../../services/interceptor/getErrorMessage";

export const CoursesDetailContent = ({coursesData}) => {

    const { t, i18n } = useTranslation()

    const queryClient = useQueryClient()

    const rateMutation = useMutation({
        mutationFn: addCourseRate,
        onSuccess: () => {
            toast.success(t("coursesDetail.content.rateSuccess"))
            queryClient.invalidateQueries({ queryKey: ["coursesList"] })
        },
        onError: (error) => {
            toast.error(`${t("comments.problem")} ${getErrorMessage(error)}`)
        },
    })

    useEffect(() => {
        if (rateMutation.isPending) toast(t("coursesDetail.content.ratePending"))
    }, [rateMutation])

    const handleRating = (value) => {
        const data = {
            CourseId: coursesData?.courseId,
            RateNumber: value,
        }

        rateMutation.mutate(data)
    }

    return (
        <div dir={i18n.dir()} className="flex flex-col gap-6 text-sm leading-7  w-167">

            <DescriptionBlocks value={coursesData?.describe} />

            <div dir={i18n.dir()} className="flex items-center gap-2">

                <div className="flex flex-row items-center gap-1">
                    <div title={t("coursesDetail.content.averageRate")} className="flex items-start text-sm">
                        (<p className="w-10 truncate" dir="ltr">{coursesData?.currentRate}</p>
                        <img src={starIcon} className="w-4 mr-0.5" />)
                    </div>

                    <ReactAwesomeStars
                        count={5}
                        value={coursesData?.currentUserRateNumber == null ? 0 : coursesData?.currentUserRateNumber}
                        onChange={(value) => handleRating(value)}
                        readOnly={coursesData?.currentUserRateNumber != null && true}
                        size={24}
                        isHalf={true}
                        primaryColor="#ffd700"
                    />
                </div>
                <span>{t("coursesDetail.content.rateIt")}</span>
            </div>
        </div>
    )
}
export default CoursesDetailContent
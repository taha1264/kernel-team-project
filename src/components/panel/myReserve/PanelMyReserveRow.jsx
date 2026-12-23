import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import viewIcon from "../../../assets/icons/panel/FavCourse-FavNews/view-stroke-rounded 1.svg"
import deleteIcon from "../../../assets/icons/panel/delete-02-stroke-rounded 1.svg"
import { myReserveGrid } from "../common/listGrid/listGrid"
import { deleteCourseReserve } from "../../../services/api/delete-data/DeleteCourseReserve"
import { Link } from "react-router-dom"
import moneyIcon from "../../../assets/icons/panel/FavCourse-FavNews/money-add-02-stroke-rounded (1) 2.svg"
import { coursePaymentFirstStep } from "../../../services/api/patch-data/CoursePayment"
import { Fragment, useState } from "react"
import { ConfirmModal } from "../../common/confirmModal/ConfirmModal"
import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import { t } from "i18next"

const statusStyles = {
    approved: { text: (t("PanelMyReserveRow.statusStyles.approved")), className: "bg-green-100 text-green-600" },
    pending: { text: (t("PanelMyReserveRow.statusStyles.pending")), className: "bg-purple-100 text-purple-600" },
}

const iconBtn = "w-9 h-9 lg:w-10 lg:h-10 rounded-full hover:bg-(--color-background3) flex items-center justify-center cursor-pointer transition-colors"

const PanelMyReserveRow = ({reserve}) => {

    const { t, i18n } = useTranslation()


    const { courseName, teacher, startDate, status, image, cost, courseId , accept } = reserve

    const currentStatus = statusStyles[status]

    const [showPaymentModal, setShowPaymentModal] = useState(false)

    const queryClient = useQueryClient()

    const { mutate, isPending } = useMutation({
        mutationFn: deleteCourseReserve,
        onSuccess: () => {
            toast.success(t("PanelMyReserveRow.toast.success"))
            queryClient.invalidateQueries({ queryKey: ["courseReserve" , "coursesList"] })
        },
        onError: (error) => {
            toast.error(t("PanelMyReserveRow.toast.error") + error.message)
        },
    })

    const handleDelete = () => {
        mutate(reserve.reserveId)
    }

    const handleDate = (date) => {
        return new Intl.DateTimeFormat("fa-IR", {
            calendar: "persian",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(new Date(date))
    }

    const coursePaymentStepOne = useMutation({
        mutationFn: (data) => {
            return coursePaymentFirstStep(reserve.reserveId, data)
        },
        onSuccess: () => {
            toast.success(t("PanelMyReserveRow.toast.successLink"))
            queryClient.invalidateQueries({ queryKey: ["courseReserve" , "coursesList"] })
            setShowPaymentModal(true)
            sessionStorage.setItem("reserveId" , reserve?.reserveId)
        },
        onError: (error) => {
            toast.error(t("PanelMyReserveRow.toast.error") + error.message)
        },
    })

    useEffect(() => {
        if (coursePaymentStepOne?.isPending) toast(t("PanelMyReserveRow.loading.text1")) 
    }, [coursePaymentStepOne])
    

    const handlePaymentBtn = () => {
        const paymentData = {
            callbackUrl: `${window.location.origin}/panel/myCourses`
        }

        coursePaymentStepOne?.mutate(paymentData)
    }

    const handleConfirm = () => {
        setShowPaymentModal(false)
        window.open(coursePaymentStepOne?.data?.link , "_blank")
    }
    
    const handleCancel = () => {
        setShowPaymentModal(false)
    }

    return (
        <Fragment>

            {/* pay modal */}
            <ConfirmModal 
                showModal={showPaymentModal}
                handleConfirm={handleConfirm}
                handleCancel={handleCancel}
                icon={moneyIcon} 
                question={t("PanelMyReserveRow.payModal.question")} 
                note={coursePaymentStepOne?.data?.message}
                buttonsNote={t("PanelMyReserveRow.payModal.buttonsNote")}
            />

            <div className={`w-full flex items-center gap-3 py-2 lg:py-0 lg:h-16 ${myReserveGrid}`} dir={i18n.dir()}>

                {image ? (
                    <img
                        src={image}
                        alt={courseName}
                        className="w-16 h-16 lg:w-20 lg:h-14 shrink-0 rounded-lg object-cover bg-(--color-background2)"
                    />
                ) : (
                    <div className="w-16 h-16 lg:w-20 lg:h-14 shrink-0 rounded-lg bg-(--color-background2)" />
                )}

                <div className="flex-1 min-w-0 flex flex-col gap-1 lg:contents">

                    <div className="truncate text-lg lg:text-xl font-semibold">
                        {courseName}
                    </div>

                    <div className="truncate text-sm lg:text-base">
                        {teacher}
                    </div>

                    <div className="truncate text-sm lg:text-base">
                        {handleDate(startDate)}
                    </div>

                    <div className="truncate text-lg lg:text-xl font-semibold flex items-end justify-end" dir="ltr">
                        <p className="text-sm lg:text-[15px]">{t("PanelMyReserveRow.money")}</p>
                        {cost?.toLocaleString() ?? "-"}
                    </div>

                    <div>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs ${currentStatus.className}`}>
                            {currentStatus.text}
                        </span>
                    </div>
                </div>

                <div className="shrink-0 flex items-center gap-1">
                    <Link
                        to={`/courses/${courseId}`}
                        className={iconBtn}
                    >
                        <img src={viewIcon} className="w-5" />
                    </Link>

                    {/* payment */}
                    {accept && <div onClick={!coursePaymentStepOne?.isPending && handlePaymentBtn} className={iconBtn}>
                        <img src={moneyIcon} className="w-5" />
                    </div>}

                    <button
                        type="button"
                        onClick={handleDelete}
                        disabled={isPending}
                        className={iconBtn}
                    >
                        <img src={deleteIcon} className="w-5" />
                    </button>
                </div>
            </div>
        </Fragment>
    )
}

export {PanelMyReserveRow}
import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import ReactAwesomeStars from "react-awesome-stars-rating"
import toast from "react-hot-toast"
import { useTranslation } from "react-i18next"
import { postAddOverviewOfAnExistTicket } from "../../../services/api/post-data/PostTickets"

const TicketReviewModal = ({ ticketId, handleClose }) => {

    const { t, i18n } = useTranslation()

    const [solvedStatus, setSolvedStatus] = useState(false)
    const [ticketRate, setTicketRate] = useState(0)

    const schema = yup.object().shape({
        overview: yup.string().trim().required(t("panelTickets.overview.required")),
    })

    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: { overview: "" },
        resolver: yupResolver(schema),
    })

    const queryClient = useQueryClient()

    const { mutate, isPending } = useMutation({
        mutationFn: postAddOverviewOfAnExistTicket,
        onSuccess: () => {
            toast.success(t("panelTickets.toast.success1"))
            queryClient.invalidateQueries({ queryKey: ["tickets"] })
            handleClose()
        },
        onError: (error) => {
            toast.error(error.message)
        },
    })

    const handleOnSubmit = (values) => {
        if (!solvedStatus && !ticketRate) {
            toast.error(t("panelTickets.toast.error"))
            return
        }

        mutate({
            ...values,
            solved: solvedStatus,
            rate: ticketRate,
            ticketId: ticketId,
        })
    }

    return (
        <div
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={handleClose}
        >
            <form
                className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl p-6 flex flex-col gap-5"
                dir={i18n.dir()}
                onClick={(e) => e.stopPropagation()}
                onSubmit={handleSubmit(handleOnSubmit)}
            >
                <h2 className="font-semibold">{t("panelTickets.modal.textHeader")}</h2>

                <div className="flex flex-col gap-1">
                    <label htmlFor="ticket-overview">{t("panelTickets.modal.text1")}</label>
                    <textarea
                        id="ticket-overview"
                        placeholder={t("panelTickets.modal.placeholder")}
                        className="w-full min-h-32 max-h-60 py-3 px-3 rounded-xl bg-(--color-body3) dark:bg-(--color-primary-soft) shadow"
                        {...register("overview")}
                    />
                    {errors.overview && <span className="text-sm text-red-600">{errors.overview.message}</span>}
                </div>

                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={solvedStatus}
                        disabled={isPending}
                        onChange={() => setSolvedStatus(!solvedStatus)}
                        className="w-5 h-5 accent-(--color-primary)"
                    />
                    {t("panelTickets.text")}
                </label>

                <div className="flex items-center gap-2">
                    <ReactAwesomeStars
                        disabled={isPending}
                        count={5}
                        value={ticketRate}
                        onChange={(value) => setTicketRate(value)}
                        size={24}
                        isHalf={true}
                        emptyIcon={<i className="far fa-star"></i>}
                        halfIcon={<i className="fa fa-star-half-alt"></i>}
                        filledIcon={<i className="fa fa-star"></i>}
                        activeColor="#ffd700"
                    />
                    <span className="text-nowrap">{t("panelTickets.score.text")}</span>
                </div>

                <div className="flex items-center justify-between">
                    <button
                        type="submit"
                        disabled={isPending}
                        className="px-6 h-10 rounded-full bg-(--color-primary) text-white cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {t("panelTickets.score.text1")}
                    </button>

                    <button
                        type="button"
                        onClick={handleClose}
                        className="px-6 h-10 rounded-full border border-(--color-body) text-(--color-body) cursor-pointer"
                    >
                        {t("panelTickets.textBack")}
                    </button>
                </div>
            </form>
        </div>
    )
}

export { TicketReviewModal }
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import toast from "react-hot-toast"
import { useTranslation } from "react-i18next"
import { createBase } from "../../../services/api/post-data/PostTickets"

const fieldClass = "w-full rounded-xl bg-(--color-body3) dark:bg-(--color-primary-soft) shadow px-3"

const TicketModal = ({ handleClose }) => {

    const { t, i18n } = useTranslation()

    const schema = yup.object().shape({
        problem: yup.string().trim().required(t("panelTickets.problem.required")),
        describe: yup.string().trim().required(t("panelTickets.describe.required")),
    })

    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: { problem: "", describe: "" },
        resolver: yupResolver(schema),
    })

    const queryClient = useQueryClient()

    const { mutate, isPending } = useMutation({
        mutationFn: createBase,
        onSuccess: () => {
            toast.success(t("panelTickets.toast.success2"))
            queryClient.invalidateQueries({ queryKey: ["tickets"] })
            handleClose()
        },
        onError: (error) => {
            toast.error(error.message)
        },
    })

    const handleOnSubmit = (values) => {
        mutate(values)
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
                <h2 className="font-semibold">{t("panelTickets.modal.textHeader1")}</h2>

                <div className="flex flex-col gap-1">
                    <label htmlFor="ticket-problem">{t("panelTickets.modal.text2")}</label>
                    <input
                        id="ticket-problem"
                        placeholder={t("panelTickets.modal.placeholder1")}
                        className={`h-12 ${fieldClass}`}
                        {...register("problem")}
                    />
                    {errors.problem && <span className="text-sm text-red-600">{errors.problem.message}</span>}
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="ticket-describe">{t("panelTickets.modal.text3")}</label>
                    <textarea
                        id="ticket-describe"
                        placeholder={t("panelTickets.modal.placeholder2")}
                        className={`min-h-32 max-h-60 py-3 ${fieldClass}`}
                        {...register("describe")}
                    />
                    {errors.describe && <span className="text-sm text-red-600">{errors.describe.message}</span>}
                </div>

                <div className="flex items-center justify-between">
                    <button
                        type="submit"
                        disabled={isPending}
                        className="px-6 h-10 rounded-full bg-(--color-primary) text-white cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {t("panelTickets.modal.text")}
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

export { TicketModal }
import { useRef, useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { useTranslation } from "react-i18next"
import { FileText, Plus, X } from "react-feather"
import { addCourseUserHomeWork } from "../../../services/api/post-data/AddCourseUserHomeWork"
import { addExerciseFile } from "../../../services/api/post-data/AddExerciseFile"

const HomeworkUploadModal = ({ homework, handleClose }) => {

    const { t, i18n } = useTranslation()

    const { homeWorkId, courseStudentId } = homework

    const fileInputRef = useRef(null)

    const [file, setFile] = useState(null)

    const queryClient = useQueryClient()

    const { mutate, isPending } = useMutation({
        mutationFn: async () => {
            const created = await addCourseUserHomeWork({
                hwid: homeWorkId,
                cstudentId: courseStudentId,
            })

            if (!created?.id) throw new Error("id not found")

            const formData = new FormData()
            formData.append("CouresUserHomeWorkId", created.id)
            formData.append("ExersiceFiles", file)

            return addExerciseFile(formData)
        },
        onSuccess: () => {
            toast.success(t("PanelMyHomework.toast.success"))
            queryClient.invalidateQueries({ queryKey: ["studentHomework"] })
            handleClose()
        },
        onError: (error) => {
            toast.error(t("PanelMyHomework.toast.error") + error.message)
        },
    })

    const handleFileChange = (event) => {
        const selectedFile = event.target.files?.[0]
        if (selectedFile) setFile(selectedFile)
        event.target.value = ""
    }

    return (
        <div
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={handleClose}
        >
            <div
                className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl p-6 flex flex-col gap-5"
                dir={i18n.dir()}
                onClick={(e) => e.stopPropagation()}
            >
                <h2 className="font-semibold">{t("PanelMyHomework.upload.title")}</h2>

                <div className="flex items-center gap-3">

                    <input
                        ref={fileInputRef}
                        type="file"
                        onChange={handleFileChange}
                        className="hidden"
                    />

                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-20 h-20 shrink-0 rounded-xl border-2 border-dashed border-(--color-body) text-(--color-body) flex items-center justify-center cursor-pointer"
                    >
                        <Plus />
                    </button>

                    {file && (
                        <div className="flex-1 min-w-0 flex items-center gap-3 border border-(--color-background2) rounded-xl p-3">
                            <div className="relative w-14 h-14 shrink-0 rounded-xl bg-red-100 text-red-500 flex items-center justify-center">
                                <FileText />
                                <button
                                    type="button"
                                    onClick={() => setFile(null)}
                                    className="absolute -top-1 -right-1 text-red-500 cursor-pointer"
                                >
                                    <X size={14} />
                                </button>
                            </div>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold" dir="ltr">{file.name}</p>
                                <p className="text-xs text-(--color-body)">{(file.size / 1024).toFixed(1)} KB</p>
                                <p className="text-xs text-green-600">{t("PanelMyHomework.upload.ready")}</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-between">
                    <button
                        type="button"
                        disabled={!file || isPending}
                        onClick={() => mutate()}
                        className="px-6 h-10 rounded-full bg-(--color-primary) text-white cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {isPending ? t("PanelMyHomework.upload.submitting") : t("PanelMyHomework.upload.submit")}
                    </button>

                    <button
                        type="button"
                        onClick={handleClose}
                        className="px-6 h-10 rounded-full border border-(--color-body) text-(--color-body) cursor-pointer"
                    >
                        {t("common.cancel")}
                    </button>
                </div>
            </div>
        </div>
    )
}

export { HomeworkUploadModal }
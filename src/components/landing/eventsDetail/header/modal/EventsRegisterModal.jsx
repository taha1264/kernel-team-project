import { Link, useNavigate } from "react-router-dom"
import { Trans, useTranslation } from "react-i18next"
import userIcon from "../../../../../assets/icons/courseDetail/user-story-stroke-rounded 1.svg"
import profileIcon from "../../../../../assets/icons/courseDetail/profile-stroke-rounded 1.svg"
import checkIcon from "../../../../../assets/icons/courseDetail/checkmark-circle-03-stroke-rounded 1.svg"

const EventsRegisterModal = ({showModal , setShowModal}) => {

    const { t, i18n } = useTranslation()

    const navigate = useNavigate()

    return (
        <div 
            className={`
                fixed left-1/2 
                -translate-x-1/2 translate-y-1/2
                ${showModal ? "bottom-1/2" : "-bottom-1/2"}
                w-[min(25rem,calc(100vw-1.5rem))] min-h-90 gap-4 transition-all duration-500
                bg-white shadow-[0_0_30px_#777] p-4 
                flex flex-col items-center justify-between 
                z-50 rounded-2xl text-center
            `}
            dir={i18n.dir()}
        >
            
            <div className="py-2 px-4 w-full bg-(--color-done2) rounded-4xl text-white text-[15px] flex items-center justify-center gap-1">
                {t("coursesDetail.modal.success")}
                <img src={checkIcon} className="h-5" />
            </div>

            <div className="w-full h-fit flex items-start justify-center gap-1 sm:gap-3">

                <div className="mt-7 flex items-center">
                    <span className="w-6 sm:w-22 border-b-2 border-dashed"></span>
                    {">"}
                </div>
                
                <div className="flex flex-col items-center gap-2">
                    <div className="w-18 h-18 rounded-full bg-(--color-primary) shadow flex items-center justify-center">
                        <img src={userIcon} className="w-[50%]" />
                    </div>
                    {t("coursesDetail.modal.myReserve")}
                </div>

                <div className="mt-7 flex items-center">
                    <span className="w-6 sm:w-22 border-b-2 border-dashed"></span>
                    {">"}
                </div>

                <div className="flex flex-col items-center gap-2">
                    <div className="w-18 h-18 rounded-full border-2 border-(--color-Footer) shadow flex items-center justify-center">
                        <img src={profileIcon} className="w-[50%]" />
                    </div>
                    {t("coursesDetail.modal.myCourse")}
                </div>
            </div>

            <p className="text-(--color-body)">
                <Trans
                    i18nKey="coursesDetail.modal.note"
                    components={{
                        link: <Link to={"/panel/myCourses"} className="text-(--color-heading) underline" />
                    }}
                />
            </p>

            <div className="flex flex-wrap items-center justify-between gap-2 w-full">

                <button 
                    onClick={() => {
                        setShowModal(false)
                        navigate("/panel/myReserveCourses")
                    }}
                    className="
                        py-2 px-6 sm:px-10 rounded-4xl 
                        bg-(--color-primary) hover:bg-(--color-boxHeaderAccount) 
                        text-white cursor-pointer 
                        transition-colors shadow
                    " 
                    type="button"
                >
                    {t("coursesDetail.modal.reserveList")}
                </button>

                <button 
                    onClick={() => setShowModal(false)}
                    className="
                        py-2 px-9 rounded-4xl 
                        bg-white hover:bg-(--color-body3) 
                        cursor-pointer border border-(--color-Footer)
                        transition-colors shadow
                    " type="button"
                >
                    {t("coursesDetail.modal.ok")}
                </button>
            </div>
        </div>
    )
}

export {EventsRegisterModal}
import { useTranslation } from "react-i18next"
import { useSelector } from "react-redux"
import { getCurrentPicture } from "../../../../hooks/profile-picture/Index"
import { getItem } from "../../../../hooks/local-storage/index"
import { GB } from "country-flag-icons/react/1x1"
import iranFlag from '../../../../assets/pictures/home/iran_flag.jpg'
import academyLogo from "../../../../assets/icons/authLayout/authLogo.svg"
import editIcon from "../../../../assets/icons/panel/pencil-edit-01-stroke-rounded 1.svg"
import homeIconLight from "../../../../assets/icons/panel/home-svgrepo-comLight.svg"
import homeIconDark from "../../../../assets/icons/panel/home-svgrepo-comDark.svg"
import userIcon from "../../../../assets/icons/panel/user-circle-svgrepo-com.svg"
import dashboardIcon from "../../../../assets/icons/panel/dashboard-circle-stroke-rounded 1.svg"
import myCourseIcon from "../../../../assets/icons/panel/book-02-stroke-rounded 1.svg"
import myReserveIcon from "../../../../assets/icons/panel/time-setting-03-stroke-rounded 1.svg"
import myCourseFavIcon from "../../../../assets/icons/panel/book-bookmark-02-stroke-rounded 1.svg"

const LandingPanelPreview = () => {

    const { t, i18n } = useTranslation()

    const isFa = i18n.resolvedLanguage === "fa"

    const userInfo = useSelector((state) => state.profileInfo?.userInfo)

    const isUser = Boolean(getItem("token") && userInfo?.id)

    const fullName = isUser ? `${userInfo.fName} ${userInfo.lName}` : t("homeSiteInfo.studentPanel.preview.name")

    const firstName = isUser ? userInfo.fName : t("homeSiteInfo.studentPanel.preview.firstName")

    const picture = (isUser && getCurrentPicture(userInfo)) || userIcon

    const navigates = [
        { key: "dashboard", icon: dashboardIcon, active: true },
        { key: "myCourses", icon: myCourseIcon },
        { key: "MyReservation", icon: myReserveIcon },
        { key: "InterestOfTheCourse", icon: myCourseFavIcon },
    ]

    return (
        <div 
            aria-hidden="true"
            className="absolute end-6 top-48 bottom-0 w-119 pointer-events-none select-none"
        >

            <div 
                dir={i18n.dir()}
                className={`
                    absolute top-0 end-0 w-216 flex gap-5 scale-[0.55]
                    ${isFa ? "origin-top-left" : "origin-top-right"}
                `}
            >

                {/* sidebar */}
                <div className="w-70 py-4 rounded-2xl bg-white dark:bg-gray-900 shadow flex flex-col items-center shrink-0">

                    {/* logo */}
                    <div className="flex w-fit items-center gap-3">
                        <img src={academyLogo} className="w-10"/>

                        <div className="text-[#3772FF] text-[15px] font-bold">
                            {t("panelLayout.note1")}
                        </div>
                    </div>

                    <div className="w-[85%] mt-8 flex flex-col gap-2">

                        <span className="text-(--color-body) text-[14px]">
                            {t("panelLayout.note2")}
                        </span>

                        {navigates.map((item) => (
                            <div key={item.key} className="flex items-center w-full h-11 rounded-4xl text-[15px]">
                                <div
                                    className={`
                                        w-full h-full rounded-4xl flex items-center gap-2 px-3
                                        ${item.active ? "bg-(--color-primary) text-white shadow-md" : ""}
                                    `}
                                >
                                    <img src={item.icon} className="h-[55%]"/>
                                    {t(`panelLayout.PanelNavigates.${item.key}`)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="w-full">

                    {/* header */}
                    <div className="h-20 px-3 bg-white rounded-2xl shadow dark:bg-gray-900 flex justify-between items-center">

                        {/* user */}
                        <div className="flex items-center gap-3">
                            <div className="w-15 h-15 rounded-full bg-(--color-primary) relative">

                                <div className="w-full h-full rounded-full overflow-hidden">
                                    <img src={picture} className="h-full mx-auto" />
                                </div>

                                <div 
                                    className="
                                        w-5 h-5 rounded-full 
                                        bg-(--color-PartCard) 
                                        absolute bottom-0.5 right-0.5 
                                        flex justify-center items-center
                                    "
                                >
                                    <img src={editIcon} className="w-[90%]" />
                                </div>
                            </div>

                            <div className="text-xl text-center">
                                {fullName}
                                <div className="text-[15px] text-(--color-body)">
                                    {t("panelLayout.textHeader")}
                                </div>
                            </div>
                        </div>

                        {/* icons */}
                        <div className="flex items-center gap-3">
                            <div
                                className={`
                                    w-12 h-12 rounded-full
                                    shadow-[0px_0px_2px_#ccc]
                                    dark:shadow-[0px_0px_2px_#eee]
                                    bg-(image:--dark-icon) bg-center bg-size-[50%] bg-no-repeat
                                    dark:bg-(image:--light-icon)
                                `}
                                style={{
                                    "--dark-icon": `url("${homeIconLight}")`,
                                    "--light-icon": `url("${homeIconDark}")`,
                                }}
                            />

                            <div
                                className="
                                    w-12 h-12 rounded-full
                                    shadow-[0px_0px_2px_#ccc]
                                    dark:shadow-[0px_0px_2px_#eee]
                                    flex justify-center items-center
                                "
                            >
                                <span className="w-9 h-9 rounded-full overflow-hidden block">
                                    {isFa ?
                                        <GB className="w-full h-full" /> :
                                        <img src={iranFlag} alt="" className="w-full h-full object-cover" />
                                    }
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="py-3 mt-5 text-3xl font-bold text-shadow-lg">
                        {t("panelHeader.greeting")}
                        {isUser ?
                            (userInfo.gender ? t("panelHeader.gender1") + firstName : firstName + t("panelHeader.gender2")) :
                            t("panelHeader.gender1") + firstName
                        } 😍
                    </div>

                    {/* comments */}
                    <div className="mt-5 p-4 bg-white dark:bg-gray-900 shadow rounded-2xl">

                        <div className="text-lg w-19/20 mx-auto mt-2">
                            {t("panelCommentsMiddle.top.text1")}
                        </div>

                        <div className="w-19/20 mx-auto p-4">
                            <p className="text-sm text-(--color-body) mb-4">
                                {t("panelCommentsMiddle.content.text1")}
                            </p>

                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-(--color-primary) overflow-hidden shrink-0">
                                    <img src={picture} className="h-full mx-auto" />
                                </div>

                                <div>
                                    <div className="text-sm">
                                        {firstName}
                                    </div>
                                    <div className="text-[11px] text-(--color-body)">
                                        {t("homeSiteInfo.studentPanel.preview.commentDate")}
                                    </div>
                                    <div className="text-sm mt-1">
                                        {t("homeSiteInfo.studentPanel.preview.commentText")}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export {LandingPanelPreview}
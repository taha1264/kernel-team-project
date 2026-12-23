import masterIcon from "../../../../assets/icons/news/quill-write-02-stroke-rounded 1.svg"
import calendarIcon from "../../../../assets/icons/courses/calendar-03-stroke-rounded 1.svg"
import studentsIcon from "../../../../assets/icons/news/view-stroke-rounded (1) 1.svg"
import { NewsNameAndRate } from "./nameAndRate/NewsNameAndRate"
import { NewsPriceAndLike } from "./priceAndLike/NewsPriceAndLike"
import { useTranslation } from "react-i18next"

const NewsBottomPart = ({bottomProps , coursesStyleType}) => {

    const { t, i18n } = useTranslation()

    const {
        id , 
        title,
        addUserFullName , 
        time , 
        currentView , 
        like , 
        userIsLiked,
        dislike , 
        currentUserDissLike,
        rate , 
        description
    } = bottomProps

    const isFa = i18n.resolvedLanguage === "fa"

    const handleDate = (date) => {
        return new Intl.DateTimeFormat(isFa ? "fa-IR" : "en-US" , {
            calendar: isFa ? "persian" : "gregory",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(new Date(date))
    }

    return (
        <div 
            className={`
                w-[90%] mx-auto 
                ${coursesStyleType ? "py-2 gap-3" : "gap-2"} 
                flex flex-col items-start  
                text-[15px] text-(--color-heading)
            `}
        >
            
            {/* name and rate */}
            <NewsNameAndRate name={title} rate={rate}/>

            {/* description */}
            <span className="w-full h-10.5 text-sm text-(--color-body) dark:text-(--bg-NightMode) line-clamp-2">
                {description}
            </span>

            {/* master */}
            <div className="w-full flex items-center gap-2 truncate">
                <img src={masterIcon} className="h-full" />
                {addUserFullName}
            </div>


            {/* students count */}
            <div className="w-full flex items-center gap-2 truncate">
                <img src={studentsIcon} className="h-full" />
                {t("newsPackage.views", { count: currentView ?? 0 })}
            </div>


            {/* calender */}
            <div className="w-full flex items-center gap-2 truncate">
                <img src={calendarIcon} className="h-full" />
                {handleDate(time)}
                <span className="text-(--color-body) dark:text-(--bg-NightMode)">{t("newsPackage.start")}</span>
            </div>

            

            {/* price and like */}
            <NewsPriceAndLike 
                id={id} 
                like={like} 
                dislike={dislike} 
                userIsLiked={userIsLiked} 
                currentUserDissLike={currentUserDissLike}
                coursesStyleType={coursesStyleType}
            />
        </div>
    )
}

export {NewsBottomPart}
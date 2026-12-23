import masterIcon from "../../../../assets/icons/news/quill-write-02-stroke-rounded 1.svg";
import calendarIcon from "../../../../assets/icons/courses/calendar-03-stroke-rounded 1.svg";
import { EventsPriceAndLike } from "./priceAndLike/EventsPriceAndLike";
import { useTranslation } from "react-i18next";
import { User } from "react-feather";

const EventsBottomPart = ({ bottomProps, coursesStyleType }) => {
  const { t, i18n } = useTranslation();

  const { id, title, instructorName, time, capacity, cost, description } =
    bottomProps;

  const isFa = i18n.resolvedLanguage === "fa";

  const handleDate = (date) => {
    return new Intl.DateTimeFormat(isFa ? "fa-IR" : "en-US", {
      calendar: isFa ? "persian" : "gregory",
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "Asia/Tehran",
    }).format(new Date(date));
  };

  return (
    <div
      className={`
				w-[90%] mx-auto 
				${coursesStyleType ? "py-2 gap-3" : "gap-2"} 
				flex flex-col items-start  
				text-[15px] text-(--color-heading)
			`}
    >
      <div title={title} className="w-full flex gap-1 text-2xl truncate">
        <p className="max-w-[80%] truncate">{title}</p>
      </div>

      {/* description */}
      <span className="w-full h-10.5 text-sm text-(--color-body) dark:text-(--bg-NightMode) line-clamp-2">
        {description}
      </span>

      {/* master */}
      <div className="w-full flex items-center gap-2 truncate">
        <img src={masterIcon} className="h-full" />
        {instructorName}
      </div>

      {/* students count */}
      <div className="w-full flex items-center gap-2 truncate">
        <User size={22} />
        {/* {t("newsPackage.views", { count: capacity ?? 0 })} */}
        {t("events.capacity", { value: capacity })}
      </div>

      {/* calender */}
      <div className="w-full flex items-center gap-2 truncate">
        <img src={calendarIcon} className="h-full" />
        {handleDate(time)}
        <span className="text-(--color-body) dark:text-(--bg-NightMode)">
          {t("newsPackage.start")}
        </span>
      </div>

      {/* price and like */}
      <EventsPriceAndLike
        id={id}
        cost={cost}
        coursesStyleType={coursesStyleType}
      />
    </div>
  );
};

export { EventsBottomPart };
import { EventsSearchFilter } from "./search/EventsSearchFilter"
import { EventsCategoryFilter } from "./category/EventsCategoryFilter"
import { EventsDateFilter } from "./date/EventsDateFilter"
import { EventsSortFilter } from "./sort/EventsSortFilter";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const EventsFilter = () => {

    const { t } = useTranslation()

    const [filterHumber, setFilterHumber] = useState(false)

    return (
        <div
            className={`
                md:w-73 h-max md:py-5 py-1
                md:relative transition-all
                ${filterHumber ? "flex w-full fixed bottom-0 left-0" : "w-0 max-md:[&>*:not(.keep-visible)]:hidden"}
                md:flex flex-col items-center md:gap-5 gap-1
                md:bg-(--color-Footer) dark:bg-(--color-body) 
                bg-white shadow-[0_-5px_3px_#eee] dark:shadow-none
                md:rounded-4xl rounded-t-4xl 
            `}
        >

            {/* humberButton */}
            <div 
                onClick={() => setFilterHumber(!filterHumber)}
                className={`
                    md:hidden keep-visible 
                    ${filterHumber ? 
                        "bg-(--color-body3) w-10 h-1" : 
                        "absolute top-3 left-3 py-1.5 px-3 bg-(--color-primary)"
                    } 
                    text-sm text-white 
                    rounded-4xl cursor-pointer
                `}
            >
                {!filterHumber &&  t("news.filter.toggle")}
            </div>

            {/* search */}
            <EventsSearchFilter />

            {/* category */}
            <EventsCategoryFilter />

            {/* date */}
            <EventsDateFilter />

            {/* filter */}
            <EventsSortFilter />
        </div>
    )
}

export {EventsFilter}
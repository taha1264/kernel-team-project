
const AboutJourneyPack = ({icon , title , desc}) => {
    return (
        <div className="w-70 h-50 flex flex-col items-center gap-2 text-center p-5">
            {/* icon */}
            <img src={icon} className="w-[30%] ml-[10%]" />

            {/* title */}
            <h1 className="text-lg">
                {title}
            </h1>

            {/* desc */}
            <p className="text-[15px] text-(--color-body3)">
                {desc}
            </p>
        </div>
    )
}

export {AboutJourneyPack}
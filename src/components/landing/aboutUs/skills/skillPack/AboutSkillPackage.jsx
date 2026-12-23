
const AboutSkillPackage = ({icon , title , desc , bgcolor}) => {
    return (
        <div className="w-100 h-50 hover:shadow-2xl dark:shadow-blue-600 rounded-2xl p-10 flex flex-col gap-4 transition-shadow">
            {/* upper */}
            <div className="text-lg flex items-center gap-2">
                <div className={`w-12 h-12 rounded-full shadow bg-(${bgcolor}) flex items-center justify-center`}>
                    <img src={icon} className="w-[60%]" />
                </div>
                {title}
            </div>

            {/* bottom */}
            <div className="text-(--color-body) text-[15px] w-full">
                {desc}
            </div>
        </div>
    )
}

export {AboutSkillPackage}
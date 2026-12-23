import starIcon from "../../../../../assets/icons/courses/star.svg"

const CourseNameAndRate = ({name , rate}) => {
    return (
        <div title={name} className="w-full flex gap-1 text-2xl truncate">
            <p className="max-w-[80%] truncate">
                {name}
            </p>
            
            {/* rate */}
            <div className="flex items-start text-sm">
                (<p className="max-w-10 truncate" dir="ltr">{rate}</p>
                <img src={starIcon} className="w-4 mr-0.5" />)
            </div>
        </div>
    )
}

export {CourseNameAndRate}
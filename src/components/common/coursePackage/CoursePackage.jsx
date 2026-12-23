import { useNavigate } from "react-router-dom"
import { CourseBottomPart } from "./bottomPart/CourseBottomPart"
import { CourseUpperPart } from "./upperPart/CourseUpperPart"

const CoursePackage = ({courseDetail , coursesStyleType}) => {
    
    const {
        courseId,
        title ,
        imageAddress , 
        levelName , 
        courseLvlId ,
        technologyList , 
        courseRate , 
        teacherName , 
        startTime , 
        active , 
        currentRegistrants , 
        cost , 
        likeCount , 
        userIsLiked ,
        dissLikeCount , 
        currentUserDissLike ,
        miniDescribe
    } = courseDetail

    const upperProps = {
        courseId: courseId ,
        picture: imageAddress , 
        category: technologyList , 
        level: levelName , 
        courseLvlId: courseLvlId,
        isLive: active
    }

    const bottomProps = {
        name: title ,
        master: teacherName , 
        time: startTime , 
        students: currentRegistrants , 
        price: cost , 
        like: likeCount , 
        userIsLiked: userIsLiked,
        dislike: dissLikeCount , 
        currentUserDissLike: currentUserDissLike,
        rate:courseRate?.avg , 
        description: miniDescribe
    }

    const navigate = useNavigate()

    const navigateToDetail = () => {
        navigate(`/courses/${courseId}`)
    }

    return (
        <div 
            onClick={navigateToDetail}
            className={`
                transition-all cursor-pointer
                flex ${coursesStyleType ? "flex-row w-220 pl-2" : "flex-col w-80 pb-2"}
                items-center justify-center gap-3 
                bg-(--color-Footer) dark:bg-(--color-body2) 
                rounded-3xl overflow-hidden group
            `}
        >
            
            {/* upper part */}
            <CourseUpperPart upperProps={upperProps} coursesStyleType={coursesStyleType}/>

            {/* bottom part */}
            <CourseBottomPart bottomProps={bottomProps} coursesStyleType={coursesStyleType}/>
        </div>
    )
}

export {CoursePackage}
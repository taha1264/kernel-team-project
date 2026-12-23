import { NewsBottomPart } from "./bottomPart/NewsBottomPart"
import { NewsUpperPart } from "./upperPart/NewsUpperPart"

const NewsPackage = ({newsDetail , coursesStyleType}) => {
    
    const {
        id,
        title ,
        currentImageAddress , 
        keyword , 
        newsCatregoryName , 
        newsRate , 
        addUserFullName , 
        updateDate , 
        currentView , 
        currentLikeCount , 
        likeId ,
        currentDissLikeCount , 
        dissLikeId ,
        miniDescribe
    } = newsDetail

    const upperProps = {
        picture: currentImageAddress , 
        category: newsCatregoryName , 
        level: keyword , 
    }

    const bottomProps = {
        id: id , 
        title: title ,
        addUserFullName: addUserFullName , 
        time: updateDate , 
        currentView: currentView , 
        like: currentLikeCount , 
        userIsLiked: likeId,
        dislike: currentDissLikeCount , 
        currentUserDissLike: dissLikeId,
        rate:newsRate?.avg , 
        description: miniDescribe
    }
    

    return (
        <div 
            className={`
                transition-all
                flex ${coursesStyleType ? "flex-row w-220 pl-2" : "flex-col w-80 pb-2"}
                items-center justify-center gap-3 
                bg-(--color-Footer) dark:bg-(--color-body2) 
                rounded-3xl overflow-hidden group
            `}
        >
            
            {/* upper part */}
            <NewsUpperPart upperProps={upperProps} coursesStyleType={coursesStyleType}/>

            {/* bottom part */}
            <NewsBottomPart bottomProps={bottomProps} coursesStyleType={coursesStyleType}/>
        </div>
    )
}

export {NewsPackage}
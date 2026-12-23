import { Fragment } from "react"
import { HomeHeader } from "./header/HomeHeader"
import { SiteInfo } from "./siteInfo/SiteInfo"
import { HomeBillboard } from "./billboard/HomeBillboard"
import { HomeMastersList } from "./masters/HomeMastersList"
import { HomeCoursesList } from "./courses/HomeCoursesList"
import { HomeNewsList } from "./news/HomeNewsList"

const Home = () => {
    return (
        <Fragment>

            {/* header */}
            <HomeHeader />

            {/* site info */}
            <SiteInfo />

            {/* billboard */}
            <HomeBillboard />

            {/* courses */}
            <HomeCoursesList />

            {/* masters */}
            <HomeMastersList />

            {/* news */}
            <HomeNewsList/>
        </Fragment>
    )
}

export {Home}
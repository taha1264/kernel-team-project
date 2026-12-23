import { Fragment } from "react"
import { AboutUsHeader } from "./header/AboutUsHeader"
import { AboutSkills } from "./skills/AboutSkills"
import { AboutJourney } from "./journey/AboutJourney"
import { AboutTeam } from "./team/AboutTeam"

const AboutUs = () => {
    return (
        <Fragment>
            <AboutUsHeader />
            <AboutJourney />
            <AboutSkills />
            <AboutTeam />
        </Fragment>
    )
}

export {AboutUs}
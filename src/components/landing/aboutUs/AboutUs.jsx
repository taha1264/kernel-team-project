import { Fragment } from "react"
import { AboutUsHeader } from "./header/AboutUsHeader"
import { AboutSkills } from "./skills/AboutSkills"
import { AboutJourney } from "./journey/AboutJourney"

const AboutUs = () => {
    return (
        <Fragment>

            <AboutUsHeader />

            <AboutJourney />

            <AboutSkills />
        </Fragment>
    )
}

export {AboutUs}
import { useEffect, useState } from "react"
import darkModeLogo from "../../../../../assets/icons/landingLayout/moon-02-stroke-rounded 1.svg"
import lightModeLogo from "../../../../../assets/icons/landingLayout/icons8-sun-250.svg"

const DarkModeBtn = () => {

    const [isDark, setIsDark] = useState(() => {
        return localStorage.getItem("theme") === "dark"
    })

    useEffect(() => {
        document.documentElement.classList.toggle("dark" , isDark)

        localStorage.setItem("theme" , isDark ? "dark" : "light")
    }, [isDark])

    return (
        <div 
                onClick={() => setIsDark(!isDark)}
                className={`
                    w-12 h-12 rounded-full 
                    shadow-[0px_0px_2px_#ccc] hover:shadow-[0px_0px_6px_#aaa]
                    dark:shadow-[0px_0px_2px_#eee] dark:hover:shadow-[0px_0px_6px_#fff] 
                    flex justify-center items-center 
                    cursor-pointer transition-all
                    bg-(image:--dark-icon) bg-center bg-size-[50%] bg-no-repeat
                    dark:bg-(image:--light-icon) dark:bg-size-[60%]
                `}
                style={{
                    "--dark-icon": `url("${darkModeLogo}")`,
                    "--light-icon": `url("${lightModeLogo}")`,
                }}
            >
            </div>
    )
}

export {DarkModeBtn}
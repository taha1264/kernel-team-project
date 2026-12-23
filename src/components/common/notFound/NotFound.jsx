import { useRef } from "react"
import { Header } from "../../landing/layout/header/Header"
import { Link } from "react-router-dom"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useTranslation } from "react-i18next";

const NotFound = () => {

    const { t, i18n } = useTranslation()

    const layoutRef = useRef(null);

    useGSAP(() => {
    gsap.from(layoutRef.current, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    });
}, { scope: layoutRef });

    return (
        <div ref={layoutRef}>

            <Header />

            <div 
                className="
                    flex flex-col items-center justify-center gap-5 
                    h-fit w-fit 
                    mt-30 mx-auto 
                    text-(--color-primary) text-center
                " 
                dir={i18n.dir()}
            >
                <h1 className="h-fit w-fit text-6xl font-bold">
                    404
                </h1>

                <span className="h-fit md:w-80 w-fit text-xl">
                    {t("panelLayout.notFound.title")}
                </span>

                <Link 
                    to={"/"}
                    className="
                        h-fit w-fit py-2 px-4 
                        bg-(--color-primary) hover:bg-(--color-boxHeaderAccount) 
                        transition-colors 
                        text-white rounded-4xl"
                >
                    {t("panelLayout.notFound.textButton")}
                </Link>
            </div>
        </div>
    )
}

export {NotFound}

const AuthSteps = ({icon , stepName , iconStyle , textStyle}) => {
    return (
        <div className="w-full md:h-[18%] flex justify-start items-center gap-3 md:gap-[3%] my-1 md:my-[1%]">
        
            {/* step icon */}
            <div
                className={`${iconStyle} rounded-full`}
                style={{
                    backgroundImage: `url("${icon}")`,
                    backgroundSize: "50%",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat"
                }}
            >
            </div>

            {/* step name */}
            <div className={textStyle}> {stepName} </div>
        </div>
    )
}

export {AuthSteps}
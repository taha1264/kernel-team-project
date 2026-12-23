
const CoursesSortRadio = ({id , value , label , selected , setSelected}) => {
    return (
        <div>
            <input 
                type="radio" 
                name="courseSort" 
                id={id}
                value={value} 
                className="hidden peer"
                checked={selected === value}
                onChange={(e) => setSelected(e.target.value)}
            />
            <label 
                htmlFor={id}
                className="
                    px-3 py-1 transition-colors
                    border peer-checked:border-none border-(--color-Footer) rounded-4xl 
                    text-[15px] peer-checked:bg-(--color-primary) peer-checked:text-white
                "
            >
                {label}
            </label>
        </div>
    )
}

export {CoursesSortRadio}
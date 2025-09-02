import Input from "./index"

const DarkInput = (props: any) => {
    const { className, ...reset } = props
    return <Input className={`dark-input ${className}`} color='rgba(255,255,255,0.7) !important'  {...reset} />
}

DarkInput.displayName = "DarkInput"

export default DarkInput
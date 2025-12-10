import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi"
import ButtonIcon from "./ButtonIcon"
import { useDarkMode } from "../context/DarkModeContext"


const DarkModeToggle = () => {
    const {isDarkMode ,ToggleDarkMode}=useDarkMode()


  return (
    <ButtonIcon onClick={ToggleDarkMode}>
     {!isDarkMode ? <HiOutlineMoon/> : <HiOutlineSun/> } 
    </ButtonIcon>
  )
}

export default DarkModeToggle

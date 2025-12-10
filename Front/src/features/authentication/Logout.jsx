import { HiArrowRightOnRectangle } from "react-icons/hi2"
import ButtonIcon from "../../ui/ButtonIcon"
import { useNavigate } from "react-router-dom"
import { useQueryClient } from "@tanstack/react-query"


const Logout = () => {

    const navigate = useNavigate()

    const queryClient=useQueryClient()

const logout= ()=>{
    try {
        
        document.cookie = `accessToken=; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict; Secure`;
        queryClient.removeQueries()
        navigate('/login' ,{replace:true})
        
      } catch  {
        throw Error() // Log the error for debugging
      }
}


  return (
        <ButtonIcon onClick={()=>logout()}>
            <HiArrowRightOnRectangle/>
        </ButtonIcon>
  )
}

export default Logout

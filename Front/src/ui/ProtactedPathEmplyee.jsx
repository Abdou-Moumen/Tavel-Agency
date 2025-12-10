import { useGetUser } from "../features/authentication/useGetUser"

const ProtactedPathEmplyee = ({children}) => {


    const {user} = useGetUser()


    if (user.role==='admin' || user.role==='employee') return children;





}

export default ProtactedPathEmplyee

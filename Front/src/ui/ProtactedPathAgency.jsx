import { useGetUser } from "../features/authentication/useGetUser"

const ProtactedPathAgency = ({children}) => {


    const {user} = useGetUser()

//user.role==='admin' || user.role==='agency' <---- before
    if ( user.role==='agency') return children;





}

export default ProtactedPathAgency

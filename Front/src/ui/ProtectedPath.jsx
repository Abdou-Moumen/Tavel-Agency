import { useGetUser } from "../features/authentication/useGetUser";


const ProtectedPath = ({children}) => {

    const {  user } = useGetUser();

    


    if (user.role==='admin') return children;


 
}

export default ProtectedPath

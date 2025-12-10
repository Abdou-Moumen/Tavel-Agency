import { useQuery } from "@tanstack/react-query";
import { getUser } from "../../services/apiAuth";


export  function useGetUser(){
    
    const {data:user,isLoading}=useQuery({
        queryFn:getUser ,
        queryKey:['GetUser'],
        
    })

    return { isLoading, user, isAuthenticated: user !== null && user !== undefined };

}
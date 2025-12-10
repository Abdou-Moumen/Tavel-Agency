import {useQuery,} from "@tanstack/react-query";

import {getAllEmails} from "../../services/apiAgency.js";
import { useParams } from "react-router-dom";


//TODO make it if the params exist then we get email of spicific id else we get all emails for that agency
function useGetAllEmails(){
    const {AgencyId} = useParams();
    


    const {data  ,isLoading , isError ,error } = useQuery(
        {
            queryFn:async()=>getAllEmails(AgencyId),
            queryKey:['GetAllEmails',AgencyId],


        },

    )

   
    // const Emails = data?.result ? data.result : data;
    const Emails = data?.result;

    return { Emails, isLoading, isError, error }
}

// eslint-disable-next-line react-hooks/rules-of-hooks
export default useGetAllEmails

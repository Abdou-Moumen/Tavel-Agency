import { useParams } from "react-router-dom";
import { GetAllOrderFullInfo } from "../../services/apiOrders";
import { useQuery } from "@tanstack/react-query";



export function useGetOrderFullInfo() {
    const { EditOrderId } = useParams();


    const {isLoading, isError, data:orderfullinfo, error} = useQuery({
        queryKey: ["orderFullInfo", EditOrderId],
        queryFn: async () => await GetAllOrderFullInfo(EditOrderId), 
        
    });

    return {isLoading, isError, orderfullinfo, error , EditOrderId};


}



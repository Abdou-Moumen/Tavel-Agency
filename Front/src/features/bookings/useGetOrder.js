import { useParams } from "react-router-dom";
import { getOrder } from "../../services/apiOrders";
import { useQuery } from "@tanstack/react-query";





export function useGetOrder() {
    const {orderId} = useParams();

    


    const {isLoading, isError, data:order, error} = useQuery({
        queryKey: ['order', orderId],
        queryFn: async () => await getOrder(orderId), 
        
    });



    return {isLoading, isError, order, error , orderId};
}


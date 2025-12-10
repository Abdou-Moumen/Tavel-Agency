import { useMutation, useQueryClient } from "@tanstack/react-query"
import { payOrder } from "../../services/apiOrders";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";



const usePayOrder = () => {
    const queryClient = useQueryClient()
    const {CheckOrderId} = useParams();

    const { mutate: Addpayment ,isLoading , isError , error } = useMutation({
        mutationFn: async (Checkin) => await payOrder(Checkin),
        onSuccess:()=>{
            toast.success("Payment have been created");
            queryClient.invalidateQueries({
              queryKey:['GetAllOrders']
            })
            queryClient.invalidateQueries({
              queryKey:['order', CheckOrderId]
            })
            
          },
          onError:(err)=>toast.error(err.message)
    });

    return {Addpayment , isLoading , isError , error , CheckOrderId}
        

    }


    
export default usePayOrder
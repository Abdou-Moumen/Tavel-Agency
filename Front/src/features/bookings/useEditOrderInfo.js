import { EditOrderInfo } from "@/services/apiOrders";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";




function useEditOrderInfo() {

    const queryClient=useQueryClient()




    const {mutate,isLoading:isEditing} = useMutation({
        mutationFn:EditOrderInfo,
        onSuccess:()=>{
            toast.success("Order have been Edited");
            queryClient.invalidateQueries({
            queryKey:['GetAllOrders']
            })
            
            
        },
        onError:(err)=>toast.error(err.message)
        })

    return {mutate,isEditing}
}

export default useEditOrderInfo;


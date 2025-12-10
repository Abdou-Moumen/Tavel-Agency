import { EditOrderImages } from "@/services/apiOrders";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";



function useEditOrderImages() {

    const queryClient=useQueryClient()

    const {mutate , isLoading:isEditingImages} = useMutation({
        mutationFn:EditOrderImages,
        onSuccess:()=>{
            toast.success("Images have been Edited");
            queryClient.invalidateQueries({
                queryKey:['GetAllOrders']
            })
        },
        onError:(err)=>toast.error(err.message)
    })

    return {mutate,isEditingImages}

}

export default useEditOrderImages;
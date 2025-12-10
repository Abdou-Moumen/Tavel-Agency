import { useMutation, useQueryClient } from "@tanstack/react-query"
import { UpdateAccount } from "../../services/apiAuth"
import toast from "react-hot-toast"


const useUpdateUserInfo = () => {
    const queryClient = useQueryClient()

    const {mutate,isLoading}=useMutation({
        mutationFn:async ({firstname,lastname})=>await UpdateAccount({firstname,lastname}),
        onSuccess:()=>{
            toast.success("The account have been updated succeffully")
            queryClient.invalidateQueries(['GetUser'])
        },
        onError:(error)=>{
            toast.error('somthing is wrong you can\'t update the data ')
            console.log(error.message)
        }



    })
    return {mutate,isLoading}
  
}

export default useUpdateUserInfo

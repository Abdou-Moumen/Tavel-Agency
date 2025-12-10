import { useMutation, useQueryClient } from "@tanstack/react-query"
import { UpdatePassword } from "../../services/apiAuth"
import toast from "react-hot-toast"


const useUpdatePassword =  ()=> {

    const queryClient = useQueryClient()

    const {mutate,isLoading}=useMutation({
        mutationFn:async ({new_password})=>await UpdatePassword({new_password}),
        onSuccess:()=>{
            toast.success("The password have been updated succeffully")
            queryClient.invalidateQueries(['GetUser'])
        },
        onError:(error)=>{
            toast.error('somthing is wrong you can\'t update the password ')
            console.log(error.message)
        }
    })

    return {mutate,isLoading}
  
}

export default useUpdatePassword

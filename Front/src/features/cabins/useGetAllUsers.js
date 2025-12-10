import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../../services/apiUsers";
import { useSearchParams } from "react-router-dom";


function useGetAllUsers() {

    const [searchParams ] = useSearchParams();


  const page = !searchParams.get('page') ? 1 : searchParams.get('page');


    const { isLoading, data: Users, isError, error } = useQuery({
        queryKey: ['UsersList'],
        queryFn:()=> getUsers(page),
      });

    return { Users, isLoading, isError, error };
}

export default useGetAllUsers;
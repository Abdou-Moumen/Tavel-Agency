import { useQuery } from "@tanstack/react-query";
import { getConformedOrders } from "../../services/apiOrders";
import { useSearchParams } from "react-router-dom";





function useGetConformedOrders() {

    const [searchParams ] = useSearchParams();


  const page = !searchParams.get('page') ? 1 : searchParams.get('page');






    const { data: Orders, isLoading, isError, error } = useQuery({
        queryFn:() => getConformedOrders(page),
        queryKey: ["GetAllConformedOrders", page],
      });
      return { Orders, isLoading, isError, error };

}

    

    export default useGetConformedOrders;

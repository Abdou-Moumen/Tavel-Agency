import { useQuery } from "@tanstack/react-query";
import { getAllOrders } from "../../services/apiOrders";
import { useSearchParams } from "react-router-dom";

function useGetAllOrders(searchQuery = "") {

  const [searchParams ] = useSearchParams();


  const page = !searchParams.get('page') ? 1 : searchParams.get('page');

  const { data: Orders, isLoading, isError, error } = useQuery({
    queryFn: () => getAllOrders(searchQuery , page),
    queryKey: ["GetAllOrders", searchQuery , page],
  });


  return { Orders, isLoading, isError, error };
}

export default useGetAllOrders;

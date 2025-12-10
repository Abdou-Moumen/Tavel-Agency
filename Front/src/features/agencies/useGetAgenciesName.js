// import { useQuery } from "@tanstack/react-query";
// import { getAllAgenciesName } from "../../services/apiAgency";



// function useGetAgenciesName() {
//   const { data:agencies, error, isLoading , isError } = useQuery({
//     queryFn: getAllAgenciesName,
//     queryKey: ['AgenciesList'],

//     });

//     //const agencies = data?.data;
    
//     return { agencies, error, isLoading ,isError};
//   }

//   export default useGetAgenciesName;


import { useQuery } from "@tanstack/react-query";
import { getAllAgenciesName } from "../../services/apiAgency";
import { useSearchParams } from "react-router-dom";

function useGetAgenciesName(searchQuery = "") {
  const [searchParams] = useSearchParams();
  const page = !searchParams.get('page') ? 1 : searchParams.get('page');

  const { data: agencies, error, isLoading, isError } = useQuery({
    queryFn: () => getAllAgenciesName(searchQuery, page),
    queryKey: ['AgenciesList', searchQuery, page],
  });

  return { agencies, error, isLoading, isError };
}

export default useGetAgenciesName;

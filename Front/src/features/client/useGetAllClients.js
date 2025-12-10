// import { useQuery } from "@tanstack/react-query";

// import { getAllClient } from "../../services/apiClient";


// function useGetAllClients(){
    
//     const {data : Clients ,isLoading , isError ,error } = useQuery(
//         {
//             queryFn:getAllClient,
//             queryKey:['GetAllClients'],
            

//         },
        
//     )

//     return {Clients , isLoading , isError , error}


// }

// export default useGetAllClients;


import { useQuery } from "@tanstack/react-query";
import { getAllClient } from "../../services/apiClient";
import { useSearchParams } from "react-router-dom";

function useGetAllClients(searchQuery = "") {

    const [searchParams ] = useSearchParams();


  const page = !searchParams.get('page') ? 1 : searchParams.get('page');






    const { data: Clients, isLoading, isError, error } = useQuery(
        {
            queryFn: () => getAllClient(searchQuery , page),
            queryKey: ['GetAllClients', searchQuery , page],
        },
    );
    return { Clients, isLoading, isError, error };
}

export default useGetAllClients;

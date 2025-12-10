import { getOrderImages } from "@/services/apiOrders";
import { useQuery } from "@tanstack/react-query";



function useGetOrderImages(orderId) {


    const { data:images, error:errorImage, isLoading:imagesLoading ,isError:isErrorImage} = useQuery({
        queryFn:  () => getOrderImages(orderId),
        queryKey: ['orderImages', orderId],
    });
    

    return { images, errorImage, imagesLoading, isErrorImage };

}

export default useGetOrderImages;
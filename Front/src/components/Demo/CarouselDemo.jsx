

import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import useGetOrderImages from "@/features/bookings/useGetOrderImages";
import Spinner from "@/ui/Spinner";

export function CarouselDemo({orderId}) {
    const { images, errorImage, imagesLoading, isErrorImage } = useGetOrderImages(orderId);

    // Check if images are loaded and not in error state
    if (imagesLoading) {
        return <Spinner />;
      } else if (isErrorImage) {
        return <p>{errorImage.message}</p>;
      }

    // Array of image URLs
    const imageUrls = [images.front_image_url, images.back_image_url];

    return (
        <Carousel className="h-[700px] w-[700px]">
            <CarouselContent>
                {imageUrls.map((imageUrl, index) => (
                    <CarouselItem key={index}>
                        <div className="p-1">
                            <Card>
                                <CardContent className="flex aspect-square items-center justify-center p-6">
                                    <img src={imageUrl} alt={`Image ${index + 1}`} className="text-4xl font-semibold"/>
                                </CardContent>
                            </Card>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    )
}
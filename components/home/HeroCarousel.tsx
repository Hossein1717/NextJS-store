import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '../ui/carousel';
import hero1 from '@/public/images/hero1.jpg';
import hero2 from '@/public/images/hero2.jpg';
import hero3 from '@/public/images/hero3.jpg';
import hero4 from '@/public/images/hero4.jpg';
import Image from 'next/image';

const carouserImages = [hero1, hero2, hero3, hero4];

function HeroCarousel() {
    return (
        <div className="hidden lg:block ">
            <Carousel>
                <CarouselContent>
                    {carouserImages.map((image, index) => {
                        return (
                            <CarouselItem key={index}>
                                <Image
                                    src={image}
                                    alt="hero"
                                    className="w-full h-96 rounded-md object-cover"
                                />
                            </CarouselItem>
                        );
                    })}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    );
}

export default HeroCarousel;

"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

interface GalleryItem {
  id: string;
  title: string;
  summary: string;
  url: string;
  image: string;
}

interface Gallery6Props {
  heading?: string;
  demoUrl?: string;
  items?: GalleryItem[];
}

const Gallery6 = ({
  heading = "Gallery",
  demoUrl = "https://www.shadcnblocks.com",
  items = [
    {
      id: "item-1",
      title: "Build Modern UIs",
      summary:
        "Create stunning user interfaces with our comprehensive design system.",
      url: "#",
      image: "/images/block/placeholder-dark-1.svg",
    },
    {
      id: "item-2",
      title: "Computer Vision Technology",
      summary:
        "Powerful image recognition and processing capabilities that allow AI systems to analyze, understand, and interpret visual information from the world.",
      url: "#",
      image: "/images/block/placeholder-dark-1.svg",
    },
    {
      id: "item-3",
      title: "Machine Learning Automation",
      summary:
        "Self-improving algorithms that learn from data patterns to automate complex tasks and make intelligent decisions with minimal human intervention.",
      url: "#",
      image: "/images/block/placeholder-dark-1.svg",
    },
    {
      id: "item-4",
      title: "Predictive Analytics",
      summary:
        "Advanced forecasting capabilities that analyze historical data to predict future trends and outcomes, helping businesses make data-driven decisions.",
      url: "#",
      image: "/images/block/placeholder-dark-1.svg",
    },
    {
      id: "item-5",
      title: "Neural Network Architecture",
      summary:
        "Sophisticated AI models inspired by human brain structure, capable of solving complex problems through deep learning and pattern recognition.",
      url: "#",
      image: "/images/block/placeholder-dark-1.svg",
    },
  ],
}: Gallery6Props) => {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  useEffect(() => {
    if (!carouselApi) {
      return;
    }
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
    };
    updateSelection();
    carouselApi.on("select", updateSelection);
    return () => {
      carouselApi.off("select", updateSelection);
    };
  }, [carouselApi]);
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between md:mb-8 md:flex-row md:items-end lg:mb-10">
          <div>
            <h2 className="mb-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-black md:mb-4 lg:mb-6 px-4 sm:px-0">
              {heading}
            </h2>
            <a
              href={demoUrl}
              className="group flex items-center gap-1 text-base sm:text-lg font-medium text-amber-600 hover:text-amber-700 transition-colors duration-300 px-4 sm:px-0"
            >
              View All Programs
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
      <div className="w-full relative">
        {/* Navigation Buttons */}
        <div className="absolute top-1/2 -translate-y-1/2 left-2 sm:left-4 z-10">
          <Button
            size="icon"
            variant="outline"
            onClick={() => {
              carouselApi?.scrollPrev();
            }}
            disabled={!canScrollPrev}
            className="disabled:pointer-events-auto h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white transition-all duration-300 bg-white/90 backdrop-blur-sm shadow-lg"
          >
            <ArrowLeft className="size-4 sm:size-5" />
          </Button>
        </div>
        <div className="absolute top-1/2 -translate-y-1/2 right-2 sm:right-4 z-10">
          <Button
            size="icon"
            variant="outline"
            onClick={() => {
              carouselApi?.scrollNext();
            }}
            disabled={!canScrollNext}
            className="disabled:pointer-events-auto h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white transition-all duration-300 bg-white/90 backdrop-blur-sm shadow-lg"
          >
            <ArrowRight className="size-4 sm:size-5" />
          </Button>
        </div>
        
        <Carousel
          setApi={setCarouselApi}
          opts={{
            breakpoints: {
              "(max-width: 768px)": {
                dragFree: true,
              },
            },
          }}
          className="relative"
        >
          <CarouselContent className="ml-4 sm:ml-8">
            {items.map((item) => (
              <CarouselItem key={item.id} className="pl-2 sm:pl-4 basis-4/5 sm:basis-auto md:max-w-[452px]">
                <div className="group flex flex-col justify-between bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-amber-200">
                  <div>
                    <div className="flex aspect-[3/2] overflow-clip rounded-t-2xl">
                      <div className="flex-1">
                        <div className="relative h-full w-full origin-bottom transition duration-300 group-hover:scale-105">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-full w-full object-cover object-center"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 sm:p-6">
                    <div className="mb-2 line-clamp-3 break-words text-lg sm:text-xl lg:text-2xl font-bold text-black group-hover:text-amber-600 transition-colors duration-300 md:mb-3">
                      {item.title}
                    </div>
                    <div className="mb-4 sm:mb-6 line-clamp-2 text-sm sm:text-base text-gray-600 leading-relaxed">
                      {item.summary}
                    </div>
                    <div className="flex items-center text-sm sm:text-base text-amber-600 font-semibold group-hover:text-amber-700 transition-colors duration-300">
                      Learn More
                      <ArrowRight className="ml-2 size-4 sm:size-5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export { Gallery6 };
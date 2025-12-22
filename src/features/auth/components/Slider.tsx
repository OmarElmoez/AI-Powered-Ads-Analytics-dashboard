import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem
} from "@/components/ui/carousel"
import { useEffect, useRef, useState } from 'react'
import { SLIDES } from '../constants'
import type { EmblaCarouselType } from "embla-carousel"
import { cn } from '@/lib/utils'
import { ContainerIcon, PatternIcon, UnionIcon } from "../assets";

const Slider = () => {
  const plugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false })
  )
  const [emblaApi, setEmblaApi] = useState<EmblaCarouselType | undefined>(undefined)
  const [selectedIndex, setSelectedIndex] = useState(0)
  useEffect(() => {
    if (!emblaApi) return

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }

    emblaApi.on("select", onSelect)
    return () => {
      emblaApi.off("select", onSelect)
    }
  }, [emblaApi])

  return (
    <section className="bg-primary h-full px-8 py-10 relative overflow-hidden">
      <UnionIcon className='absolute -right-3 -top-3 opacity-70' />
      <PatternIcon className='absolute -left-3 -top-3 opacity-30' />
      <ContainerIcon className='absolute right-0 -bottom-5 opacity-50' />
      <div className='flex flex-col gap-2 h-full'>
        <div className='flex flex-col pb-[60px] flex-1'>
          <Carousel
            plugins={[plugin.current]}
            opts={{
              loop: true,
              align: "start",
            }}
            setApi={setEmblaApi}
            className="w-full flex-1"
            onMouseEnter={() => plugin.current.stop()}
            onMouseLeave={() => plugin.current.reset()}
          >
            <CarouselContent>
              {SLIDES.map((item, index) => (
                <CarouselItem key={index} className='h-full'>
                  <article className='flex flex-col gap-12 h-full'>
                    <div className='flex flex-col lg:gap-4 md:gap-2 gap-3'>
                      <div className="flex items-start gap-2">
                        <item.icon className='md:w-9 md:h-8 w-[29px] h-[26px] ' />
                        <h2 className="font-semibold xl:text-[30px] lg:text-[26px] md:text-2xl text-xl text-white">
                          {item.title}
                        </h2>
                      </div>
                      <p className='font-medium lg:text-lg text-base text-slider'>
                        {item.description}
                      </p>
                    </div>
                    <div className="flex justify-center items-center my-auto">
                      <img src={item.image} alt="platform image" />
                    </div>
                  </article >
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <nav className='w-full flex justify-center items-center gap-2 mt-6'>
            {
              [0, 1, 2, 3].map((e) => (
                <div key={e} className={cn(`h-2 w-8 rounded-4xl transition duration-150`, e === selectedIndex ? "bg-white" : "bg-pagination-dot")}></div>
              ))
            }
          </nav>
        </div>
        <footer className='flex flex-col gap-12 mt-auto'>
          <div className='w-full flex justify-center items-center xl:gap-4 lg:gap-3'>
            <p className='text-sm lg:text-lg text-white'>Lorem Ipsum</p>
            <div className='xl:w-5 xl:h-5 w-4 h-4 rounded-full bg-white'></div>
            <p className='text-sm lg:text-lg text-white'>Lorem Ipsum</p>
            <div className='xl:w-5 xl:h-5 w-4 h-4  rounded-full bg-white'></div>
            <p className='text-sm lg:text-lg text-white'>Lorem Ipsum</p>
            <div className='xl:w-5 xl:h-5 w-4 h-4  rounded-full bg-white hidden 2xl:block'></div>
            <p className='text-sm lg:text-lg text-white hidden 2xl:block'>Lorem Ipsum</p>
          </div>
        </footer>
      </div>
    </section >
  )
}
export default Slider
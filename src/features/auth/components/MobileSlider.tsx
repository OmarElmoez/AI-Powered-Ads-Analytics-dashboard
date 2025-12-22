import { ContainerIcon, PatternIcon, UnionIcon } from "../assets";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext
} from "@/components/ui/carousel"
import { cn } from '@/lib/utils'
import { ChevronRight } from 'lucide-react';
import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'
import type { EmblaCarouselType } from "embla-carousel"
import { Button } from '@/components/ui/button'
import { SLIDES } from "../constants";

const MobileSlider = ({ slideIndex, setSlideIndex }: { slideIndex: number, setSlideIndex: Dispatch<SetStateAction<number>> }) => {
  const [emblaApi, setEmblaApi] = useState<EmblaCarouselType | undefined>(undefined)

  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => {
      setSlideIndex(emblaApi.selectedScrollSnap())
    }

    emblaApi.on("select", onSelect)
    return () => {
      emblaApi.off("select", onSelect)
    }
  }, [emblaApi])

  const handleSkip = () => {
    setSlideIndex(4);
  }

  const handleIncreaseSlideIndex = () => {
    setSlideIndex((prev) => prev + 1)
  }

  return (
    <section className="bg-primary h-full xl:py-6 px-6 py-12 relative overflow-hidden">
      <UnionIcon className='absolute -right-3 -top-3 opacity-70' />
      <PatternIcon className='absolute -left-3 -top-3 opacity-30' />
      <ContainerIcon className='absolute right-0 -bottom-5 opacity-50' />
      <Carousel
        setApi={setEmblaApi}
      >
        <CarouselContent>
          {SLIDES.map((item, index) => (
            <CarouselItem key={index}>
              <article className='flex flex-col gap-12 h-full'>
                <div className='flex flex-col gap-3.5'>
                  <div className="flex items-start gap-2">
                    <item.icon className='md:w-9 md:h-8 w-[29px] h-[26px]' />
                    <h2 className="font-semibold sm:text-xl text-lg text-white">
                      {item.title}
                    </h2>
                  </div>
                  <p className='font-medium leading-[22px] sm:text-base text-sm text-slider'>
                    {item.description}
                  </p>
                </div>
                <div className="flex justify-center items-center">
                  <img src={item.image} alt="" />
                </div>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>

        <footer className='flex flex-col gap-12 mt-10'>
          <nav className='w-full flex justify-center items-center gap-2'>
            {
              [0, 1, 2, 3].map((e) => (
                <div
                  key={e}
                  className={cn(`
                                    sm:h-2 h-1.5 sm:w-8 w-5 rounded-4xl transition duration-150`,
                    e === slideIndex ? "bg-white" : "bg-pagination-dot")}></div>
              ))
            }
          </nav>

          <div className='flex justify-between items-center gap-3'>
            <button className='flex items-center gap-2 text-white font-semibold text-lg cursor-pointer'
                    onClick={handleSkip}
            >
              Skip
              <ChevronRight className='translate-y-0.5' />
            </button>
            <div
            >
              {slideIndex < 3 ? <CarouselNext
                className='bg-transparent border-none text-white font-semibold text-lg! cursor-pointer hover:bg-transparent hover:text-white'
              /> : <Button
                onClick={handleIncreaseSlideIndex}
                className='bg-transparent py-0! border-none text-white font-semibold text-lg! cursor-pointer hover:bg-transparent hover:text-white'
              >Next</Button>
              }

            </div>
          </div>

          <div className='w-full flex justify-center items-center md:gap-4 gap-3'>
            <p className='text-sm lg:text-lg text-white'>Lorem Ipsum</p>
            <div className='xl:w-5 xl:h-5 w-4 h-4 rounded-full bg-white'></div>
            <p className='text-sm lg:text-lg text-white'>Lorem Ipsum</p>
            <div className='xl:w-5 xl:h-5 w-4 h-4  rounded-full bg-white hidden md:block'></div>
            <p className='text-sm lg:text-lg text-white hidden md:block'>Lorem Ipsum</p>
          </div>

        </footer>
      </Carousel>

    </section>
  )
}


export default MobileSlider;
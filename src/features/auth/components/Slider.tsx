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
    <section className="h-screen relative w-full ">
      <Carousel
        plugins={[plugin.current]}
        opts={{
          loop: true,
          align: "start",
        }}
        setApi={setEmblaApi}
        className="w-full h-full"
        onMouseEnter={() => plugin.current.stop()}
        onMouseLeave={() => plugin.current.reset()}
      >
        <CarouselContent>
          {SLIDES.map((item) => (
            <CarouselItem key={item.title}>
              <img
                src={item.image}
                alt="platform image"
                className="h-screen w-full"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <nav className='flex justify-center items-center gap-2 absolute bottom-10 left-[50%] translate-x-[-50%]'>
        {
          [0, 1, 2, 3, 4].map((e) => (
            <div key={e} className={cn(`h-2 w-8 rounded-4xl transition duration-150`, e === selectedIndex ? "bg-white" : "bg-neutral-500")}></div>
          ))
        }
      </nav>
    </section >
  )
}
export default Slider
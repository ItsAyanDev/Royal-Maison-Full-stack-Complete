"use client"

import React, { useEffect, useState } from 'react'
import { content } from '../data-objects/hero'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

function Hero() {

    const [currentIndex, setCurrentIndex] = useState(0)

    const activeSlide = content[currentIndex]

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % content.length)
        }, 2000)
        return () => clearInterval(interval)
    }, [currentIndex])


    return (
        <section className='relative h-[92vh] w-full overflow-hidden' >
            {content.map((slide, index) => (
                <Image key={slide.title} src={slide.image} priority={index === 0} alt='imagehero' fill loading='eager'
                    className={`w-auto h-auto object-cover object-[75%_center] lg:object-[75%_center] md:object-center transition-opacity duration-500 ease-in-out ${index === currentIndex ? "opacity-100" : "opacity-0"} `} />
            ))}
            <div className='absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-transparent ' />
            <div className={`relative z-10 h-full max-w-[100em] mx-auto px-6 md:px-12 flex flex-col justify-center `} >
                <div className='max-w-xl' >
                    <p className="text-[11px] uppercase tracking-[0.28em] text-gold mb-4">{activeSlide.eyeBrowTitle}</p>
                    <h1 className="text-5xl font-serif md:text-7xl text-cream">{activeSlide.title}</h1>
                    <p className="text-white/75 mt-5 text-sm max-w-md md:text-base leading-relaxed mb-8">{activeSlide.subTitle}</p>
                    <Link className="inline-flex border py-3 px-8 text-white/85 border-white/65 items-center uppercase hover:bg-cream hover:text-black " href={activeSlide.ctaHref}>{activeSlide.btnText}</Link>
                </div>
            </div>
            <div className='absolute flex z-10 items-center gap-4 bottom-8 right-10 ' >
                <div className='md:w-10 md:h-10 w-6 h-6 rounded-full md:rounded-xl border border-white/60 hover:bg-white hover:text-charcoal bg-black/30 text-white/60 flex justify-center items-center '
                    onClick={() => setCurrentIndex((prev) => (prev - 1 + content.length) % content.length)} >
                    <ChevronLeft />
                </div>
                <div className='flex gap-3' >
                    {content.map((slide, index) => (
                        <div key={slide.id} onClick={() => setCurrentIndex(index)} className={` ${index === currentIndex ? "bg-white" : "bg-white/30"} h-[3px] rounded-full w-3 md:w-8 cursor-pointer `} ></div>
                    ))}
                </div>
                <div className='md:w-10 md:h-10 w-6 h-6 rounded-full md:rounded-xl border border-white/60 hover:bg-white hover:text-charcoal cursor-pointer bg-black/30 text-white/60 flex justify-center items-center '
                    onClick={() => setCurrentIndex((prev) => (prev + 1) % content.length)} >
                    <ChevronRight />
                </div>
            </div>
            <div className="hidden md:flex absolute bottom-8 left-6 md:left-12 z-20 items-center gap-4">
                <span className="text-[9px] uppercase tracking-[0.28em] text-white/60">Scroll To Discover</span>
                <div className="w-[1px] h-10 bg-white/25 relative overflow-hidden">
                    <div className="w-full h-5 bg-white animate-scroll-indicator" />
                </div>
            </div>

        </section >
    )
}

export default Hero
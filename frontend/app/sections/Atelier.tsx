"use client"

import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { atelierHighlights } from '../data-objects/hero'
import { redirect } from 'next/navigation'

function Atelier() {
    return (
        <section className='bg-[#FAF8F5] text-[#141414] py-16 sm:py-20 lg:py-24 overflow-x-clip ' >
            <div className='max-w-7xl mx-auto bg-white border border-gold/50 p-5 lg:p-15' >

                {/* top header section */}
                <div className='flex lg:items-end justify-between flex-col lg:flex-row gap-10 lg:gap-0 ' >
                    <div className='flex flex-col gap-5' >
                        <div className='flex items-center gap-3 text-gold uppercase tracking-[0.2em] font-bold ' >
                            <span className='w-4 h-0.5 bg-gold' ></span>
                            <p className='text-[13px]' >The House</p>
                        </div>
                        <h2 className='font-serif text-4xl lg:w-full w-80 lg:text-5xl font-semibold' >Rooted in Slow Craft, Made for Presence.</h2>
                        <p className='lg:text-[14px] text-[10px] font-medium lg:w-150 w-90 text-[#5C5852] ' >At Royal Maison, every extrait de parfum is aged in dark French oak,
                            distilled slowly over weeks from rare natural resins, Cambodian agarwood,
                            and crimson saffron. An olfactory lineage built on restraint, texture,
                            and uncompromising sillage.</p>
                    </div>
                    <Link href={'/our-craft'} className='group text-[11px] uppercase tracking-[0.2em] flex items-center gap-1 border-b w-fit hover:text-[#8C7046] hover:border-[#8C7046] transition-colors ' >
                        <span>Explore The Archive</span>
                        <ArrowRight className='w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300 ' />
                    </Link>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5 items-stretch py-10 ' >
                    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.65, delay: 0.5, ease: [0.22, 1, 0.36, 1] }} className="mt-3 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 border-b border-[#141414]/10 pb-6" >
                        <div className='relative w-full aspect-[4/5] overflow-hidden flex-1 ' >
                            <Image onClick={()=>redirect('/our-craft')} src={'/images/products/atelier-oud-craft.webp'} alt='atelier-oud-craft' fill className='object-cover' sizes='(max-width: 1024px) 100vw, 50vw ' />
                        </div>
                    </motion.div>
                    <div className='flex flex-col gap-4 lg:gap-5' >
                        <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: "some" }} transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="mt-3 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 border-b border-[#141414]/10 pb-6" >
                            <div className='relative w-full aspect-[16/9] overflow-hidden bg-[#EFECE6]' >
                                <Image onClick={()=>redirect("/our-craft")}  src={'/images/products/atelier-archive-bottles.webp'} alt='atelier-oud-craft' fill className='object-cover' sizes='(max-width: 1024px) 100vw, 50vw ' />
                            </div>
                        </motion.div>
                        <div className='flex-1 bg-[#FAF8F5] border border-gold/50 p-6 sm:p-8 flex flex-col justify-center gap-4 ' >
                            <h3 className='text-[20px] text-gold font-semibold uppercase tracking-[0.2em] ' >ROYAL MAISON CRAFT HIGHLIGHTS</h3>
                            {atelierHighlights.map((item, index) => (
                                <div key={index} className='flex gap-3' >
                                    <span className='flex items-baseline gap-3 text-gold ' >{item.num} <span>/</span> </span>
                                    <p className='text-[17px]' >{item.title}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>


            </div>
        </section >
    )
}

export default Atelier
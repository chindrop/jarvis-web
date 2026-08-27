import Link from 'next/link';
import React from 'react'
import { Routes } from '@/utils/routeUrl';

const HeroSection = () => {
    return (
        <>
            <section className="h-[max-content] xl:h-[calc(100vh-6rem)] mt-[6rem] flex flex-col md:items-center pt-16 xl:pt-30 pb-24">
                <div className="flex flex-col md:items-center px-5 md:px-0">
                    <div className="text-[0.55rem] md:text-xs w-[22.5rem] md:w-auto border border-primary-color md:px-5 py-2 rounded-full bg-primary-color text-secondary-color font-black shadow-[35px_7px_65px_-5px_rgba(194,255,96,0.8)] text-center uppercase">trusted by innovators & enterprises across germany and europe</div>
                    <div className="leading-[50px] lg:leading-[80px] 2xl:leading-[90px] md:text-center mt-2 lg:mt-8">
                        <h1 className="text-[clamp(2.5rem,5.5vw,6rem)] opacity-[0.5]">Turn ideas into</h1>
                        <h1 className="text-[clamp(2.5rem,5.5vw,6rem)]">intelligent software</h1>
                    </div>
                    <p className='block w-[90%] md:w-[60%] lg:w-[40%] md:text-center mt-2 xl:mt-8 2xl:text-xl'>We build custom AI-powered products across web, desktop, and embedded systems with machine learning, computer vision, and scalable engineering at the core.</p>
                    <div className='flex gap-3 mt-5 md:mt-8'>
                        <a   href="https://calendar.google.com/calendar/u/0/r/eventedit?text=Meeting+with+Jarvis&details=Let%27s+discuss+the+project&location=Google+Meet&dates=20251102T120000Z/20251102T123000Z" className="rounded-full border px-10 py-3 flex justify-center items-center text-[#000000] bg-[#FFFFFF]" target="_blank">
                            Book a call
                        </a>
                        <Link href={Routes.OUR_WORK} className="rounded-full border px-10 py-3 flex justify-center items-center">Our Work</Link>
                    </div>
                </div>
            </section>
        </>
    )
}

export default HeroSection;

import React from 'react'
import { projects } from '@/utils/types/all-types';
import Link from 'next/link';
import { Routes } from '@/utils/routeUrl';
import Image from 'next/image';
import { alt } from '@/utils/alt';

const Work = () => {
    return (
        <>
            <section className='h-[max-content] w-full 2xl:w-[2180px] 2xl:mx-auto px-5 md:px-10 flex flex-col pb-16 md:pb-24 xl:pb-32'>
                <div className='flex justify-between items-center'>
                    <h1 className='heading_text'>Our Work</h1>
                    <Link href={Routes.OUR_WORK} className='opacity-[0.5] font-bold text-[clamp(1rem,1.5vw,32px)] underline underline-offset-8 hidden md:block'>View all projects</Link>
                </div>
                <p className='block w-[90%] md:w-[60%] xl:w-[40%] 2xl:text-xl'>We create tailored AI solutions that solve real-world challenges from web platforms to embedded systems.</p>
                <div className='w-full grid grid-cols-1 lg:grid-cols-3 gap-10 md:gap-5 mt-5 md:mt-8'>
                    {projects.slice(0, 3).map((project) => {
                        return (
                            <Link href={`${Routes.OUR_WORK}/${project.id}`} key={project.id} className='relative'>
                                <div className='h-[300px] md:h-[400px] rounded-xl relative group overflow-hidden xl:hover:brightness-75'>
                                    <Image
                                        className="object-fill rounded-xl"
                                        src={project.image}
                                        alt={alt}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        priority
                                    />
                                    <div className='bottom-[-200px] group-hover:bottom-0 left-0 transition-all ease-in-out duration-400 w-full h-[15%] bg-black z-10 absolute opacity-70 hidden xl:flex items-center px-5 font-bold'>
                                        <p className='translate-y-[200px] group-hover:translate-y-0 transition-all ease-in-out duration-400 delay-140 absolute z-10 font-bold'>View project</p>
                                    </div>
                                </div>
                                <div className='mt-2 flex justify-between text-sm md:text-base'>
                                    <h2>{project.title}</h2>
                                    <p className='xl:hidden underline underline-offset-8'>View project</p>
                                </div>
                            </Link>
                        )
                    })}
                </div>
                {/* This link is for only mobile screens */}
                <Link href={Routes.OUR_WORK} className='opacity-[0.5] font-bold mt-5 underline underline-offset-8 block md:hidden text-lg'>View all projects</Link>
            </section>
        </>
    )
}

export default Work;

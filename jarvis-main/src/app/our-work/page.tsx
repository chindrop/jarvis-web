'use client';
import React from 'react';
import Link from 'next/link';
import { projects } from '@/utils/types/all-types';
import { Routes } from '@/utils/routeUrl';
import Image from 'next/image';
import { alt } from '@/utils/alt';

const OurWorkPage = () => {
  return (
    <div className="h-[max-content] w-full 2xl:w-[2180px] 2xl:mx-auto mt-[6rem] md:mt-[8rem] flex flex-col px-5 md:px-10 pb-24">
      <h1 className='heading_text'>Our Work</h1>
      <p className='mt-2 2xl:text-xl md:w-[50%]'>We create tailored AI solutions that solve real-world challenges — from web platforms to embedded systems. Our projects blend cutting-edge machine learning, computer vision, and NLP with scalable engineering for measurable impact.</p>
      <div className='w-full grid grid-cols-1 lg:grid-cols-3 gap-10 md:gap-7 mt-5 md:mt-8'>
        {projects.map((project) => {
          return (
            <Link
              key={project.id}
              href={`${Routes.OUR_WORK}/${project.id}`}>
              <div className='h-[300px] md:h-[400px] rounded-lg relative group xl:hover:brightness-75 overflow-hidden'>
                <Image
                  className="object-fill rounded-lg"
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
              <div className='mt-2 flex justify-between'>
                <h2>{project.title}</h2>
                <p className='xl:hidden underline underline-offset-8'>View project</p>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default OurWorkPage;

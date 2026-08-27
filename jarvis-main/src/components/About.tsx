'use client';
import React from "react";
import Image from 'next/image';
import { alt } from '@/utils/alt';


const About = () => {

    return (
        <div className='h-[max-content] w-full 2xl:w-[2180px] 2xl:mx-auto px-5 md:px-10 flex flex-col lg:flex-row pb-16 md:pb-24 xl:pb-32'>
            <div className='lg:w-1/2'>
                <h1 className='heading_text'>About Us</h1>
                <p className='mt-2 md:mt-8 2xl:text-xl 2xl:w-[80%]'>At Jarvis, we turn AI into practical, real-world solutions. We design and build custom products across web, desktop, and embedded systems.</p>
                <p className='mt-3 2xl:text-xl 2xl:w-[80%]'>Our expertise includes machine learning, computer vision, and NLP. We combine scalable engineering with intuitive design for reliable deployment. Driven by innovation, we help businesses transform ideas into impactful AI solutions.</p>
                <button className="rounded-full border px-10 py-3 mt-8 hidden lg:flex justify-center items-center text-[#000000] bg-[#FFFFFF]">
                    <a href="">Book a call</a>
                </button>
            </div>
            <div className='lg:w-1/2 flex justify-center mt-12 md:mt-18 lg:mt-0'>
                <div className='w-[260px] h-[350px] rounded-lg relative group'>
                    <div className='w-full h-full bg-white rounded-lg absolute rotate-[-10deg] group-hover:rotate-0 transition-all ease-in-out duration-300'></div>
                    <div className='w-full h-[330px] bg-[#C4C4C4] rounded-lg absolute top-7 rotate-[13deg] group-hover:rotate-0 transition-all ease-in-out duration-300'></div>
                    <div className='w-full h-full rounded-lg absolute transition-all ease-in-out duration-300 group-hover:grayscale-75 card-one'>
                        <Image
                            className="object-cover rounded-lg"
                            src='/images/about-img.jpg'
                            alt={alt}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            priority
                        />
                    </div>
                </div>
            </div>
            <button className="rounded-full border w-[10rem] py-3 mx-auto mt-14 md:mt-18 flex justify-center items-center lg:hidden text-[#000000] bg-[#FFFFFF]">
                <a href="">Book a call</a>
            </button>
        </div>
    )
}

export default About;


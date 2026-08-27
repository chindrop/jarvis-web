import React from 'react'
import { servicesCards } from '@/utils/types/all-types';

const Services = () => {
    return (
        <div id='services' className='h-[max-content] w-full 2xl:w-[2180px] 2xl:mx-auto px-5 md:px-10 flex flex-col pb-16 md:pb-24 xl:pb-32'>
            <h1 className='heading_text'>Our Services</h1>
            <p className='block w-[90%] md:w-[60%] xl:w-[40%] 2xl:text-xl'>We specialize in creating custom AI-powered solutions that transform how businesses operate and innovate.</p>
            <div className='w-full mt-5 md:mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5'>
                {servicesCards.map((card) => {
                    return (
                        <div key={card.id} className='h-[230px] lg:h-[300px] bg-[linear-gradient(to_bottom_right,#27292b_60%,#848A91_140%)] rounded-xl flex flex-col justify-between px-5'>
                            <h1 className='text-[clamp(2rem,5vw,4rem)] mt-2'>{card.number}</h1>
                            <div className='pb-8'>
                                <p className='font-bold text-lg'>{card.title}</p>
                                <p className='text-sm block w-[70%]'>{card.description}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
            <h2 className='mt-5 mx-auto text-center text-[clamp(1.5rem,3.5vw,36px)] block w-[80%] md:w-[60%] xl:w-[40%]'>Would you like to inquire about any other service?</h2>
            <button className="rounded-full border w-[10rem] py-3 flex justify-center items-center mx-auto mt-5">
                <a href="">Talk To Us</a>
            </button>
        </div>
    )
}

export default Services;

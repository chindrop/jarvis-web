import React from 'react'
import Marquee from "react-fast-marquee";
import { testimonialCards } from '@/utils/types/all-types';
import Image from 'next/image';
import { alt } from '@/utils/alt';

const Testimonials = () => {
    return (
        <div className='h-[max-content] w-full 2xl:w-[2180px] 2xl:mx-auto px-5 md:px-10 flex flex-col pb-16 md:pb-24 xl:pb-32'>
            <h1 className='heading_text'>Testimonials</h1>
            <p className='block w-[90%] md:w-[60%] xl:w-[40%] 2xl:text-xl'>Our clients share how Jarvis has transformed their vision into AI-powered solutions. Their stories highlight the trust, impact, and results we deliver.</p>
            <Marquee
                pauseOnHover={true}
                gradient={true}
                gradientColor="rgb(30, 31, 33)"
                gradientWidth={100}
                speed={50}
                className='mt-5 md:mt-8'>
                <div className='grid grid-cols-3 gap-5 pr-5'>
                    {testimonialCards.map((testimonialCard) => {
                        return (
                            <div key={testimonialCard.id} className='h-[220px] rounded-xl p-5 bg-[#27292b] flex-shrink-0 w-[100vw] sm:w-[80vw] md:w-[40vw] lg:w-[30vw]'>
                                <div className='w-[3rem] h-[3rem] rounded-full relative'>
                                    <Image
                                        className="object-cover rounded-full"
                                        src={testimonialCard.image}
                                        alt={alt}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        priority
                                    />
                                </div>
                                <h3 className='font-bold text-sm mt-2'>{testimonialCard.name}</h3>
                                <p className='w-[80%] my-5'>{testimonialCard.feedback}</p>
                            </div>

                        );
                    })
                    }
                </div>
            </Marquee>

        </div>
    )
}

export default Testimonials;

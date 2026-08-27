import React from 'react'
import Image from 'next/image'
import Marquee from "react-fast-marquee";
import { alt } from '@/utils/alt'

const Ecosystem = () => {
    const images = [
        "/images/whu.png",
        "/images/whu.png",
        "/images/whu.png",
        "/images/whu.png",
    ];

    return (
        <div className='h-[max-content] w-full 2xl:w-[2180px] 2xl:mx-auto px-5 md:px-10 flex flex-col pb-16 md:pb-24 xl:pb-32'>
            <h1 className='heading_text'>Our Ecosystem</h1>
            <p className='block w-[90%] md:w-[60%] xl:w-[40%] 2xl:text-xl'>We thrive in a collaborative network of partners, tools, and platforms that accelerate AI innovation. Together, we build an environment where ideas scale into real-world impact.</p>
            <Marquee
                pauseOnHover={true}
                gradient={true}
                gradientColor="rgb(0, 0, 0)"
                gradientWidth={50}
                speed={50}
                className="mt-12 md:mt-16"
            >
                {images.concat(images).map((image, index) => (
                    <div
                        key={index}
                        className="basis-[11rem] h-[9rem] flex-shrink-0 w-[80vw] sm:w-[60vw] md:w-[30vw] lg:w-[20vw] mx-5"
                    >
                        <div className='relative lg:w-[100%] h-[70%] 2xl:h-full'>
                            <Image
                                className="object-fill rounded-xl brightness-50 opacity-95"
                                src={image}
                                alt={alt}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                priority
                            />
                        </div>
                    </div>
                ))}
            </Marquee>
        </div>
    )
}

export default Ecosystem;

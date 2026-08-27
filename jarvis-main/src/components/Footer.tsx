import Link from 'next/link';
import React from 'react'
import { SocialMedia, Routes } from '@/utils/routeUrl';

const Footer = () => {
    return (
        <div className='w-full h-[max-content] md:h-[500px] bg-footer-color relative overflow-y-hidden flex justify-center px-5 md:px-0 pt-20 pb-20 md:pb-0'>
            <div className='w-full flex flex-col gap-14 md:gap-0 md:flex-row justify-evenly z-40'>
                <div>
                    <h1 className='font-semibold text-xl'>Nav Links</h1>
                    <div>
                        <Link href={Routes.HOME} className='block mt-2'>Home</Link>
                        <Link href={Routes.OUR_WORK} className='block mt-2'>Our Work</Link>
                    </div>
                </div>
                <div>
                    <h1 className='font-semibold text-xl'>Contact</h1>
                    <div>
                        <Link href={SocialMedia.TWITTER} className='block mt-2'>Twitter/X</Link>
                        <Link href={SocialMedia.GTHUB} className='block mt-2'>GitHub</Link>
                        <Link href={SocialMedia.LINKEDIN} className='block mt-2'>LinkedIn</Link>
                        <a href="" className='block mt-2'>jarvis@gmail.com</a>
                    </div>
                </div>
                <div>
                    <h1 className='font-semibold text-xl'>Company</h1>
                    <div>
                        <Link href={Routes.PRIVACY_POLICY} className='block mt-2'>Privacy Policy</Link>
                        <Link href={Routes.TERMS_OF_SERVICE} className='block mt-2'>Terms of Service</Link>
                    </div>
                </div>
            </div>
            <div className='absolute bottom-[-60px] md:bottom-[-90px] lg:bottom-[-110px] xl:bottom-[-240px] left-[50%] translate-x-[-50%] font-black font-kavoon text-[clamp(2rem,30vw,500px)] text-footer-logo-color'>Jarvis</div>
        </div>
    )
}

export default Footer;

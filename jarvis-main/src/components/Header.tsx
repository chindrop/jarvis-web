'use client';

import React from 'react'
import { Routes } from '@/utils/routeUrl';
import ActiveLink from './ActiveLink';
import { useState } from 'react';
import MobileNav from './MobileNav';

const Header = () => {

    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    }

    return (
        <>
            <header className="w-full h-[6rem] fixed top-0 left-0 flex items-center justify-between px-5 md:px-10 glass z-[120]">
                <span className="font-kavoon text-[24px] font-semibold">Jarvis</span>
                {/* This hamburger menu is for only mobile screens */}
                <div className='md:hidden flex flex-col gap-1' onClick={toggleMenu}>
                    <div className={`w-6 h-0.5 bg-white`}></div>
                    <div className={`w-4 h-0.5 bg-white`}></div>
                </div>
                {/* This navigation section is for only desktop screens */}
                <div className="hidden lg:flex gap-5">
                    <ActiveLink href={Routes.HOME}>home</ActiveLink>
                    <ActiveLink href={Routes.OUR_WORK}>our work</ActiveLink>
                    <ActiveLink href={Routes.PRIVACY_POLICY}>privacy policy</ActiveLink>
                    <ActiveLink href={Routes.TERMS_OF_SERVICE}>terms of service</ActiveLink>
                </div>
                <button className="rounded-full border px-5 py-2 hidden lg:flex justify-center items-center">
                    <a href="">contact us</a>
                </button>
            </header>
            <MobileNav isOpen={isOpen} toggleMenu={toggleMenu}/>
        </>
    )
}

export default Header;

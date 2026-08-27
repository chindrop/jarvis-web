'use client';

import React from 'react';
import { Routes } from '@/utils/routeUrl';
import ActiveLink from './ActiveLink';

type MenuProps = {
  isOpen: boolean;
  toggleMenu: () => void;
};

const MobileNav = ({ isOpen, toggleMenu }: MenuProps) => {

  return (
    <div className={`md:hidden w-full h-full fixed top-0  bg-black z-[50] flex flex-col items-center justify-center gap-5 transform ${isOpen ? 'translate-x-0' : '-translate-y-full'} transition-transform duration-500 ease-in-out`}>
      <div className='flex flex-col justify-center items-center gap-5 h-[80%] text-2xl text-white uppercase'>
        <ActiveLink href={Routes.HOME} onClick={toggleMenu}>home</ActiveLink>
        <ActiveLink href={Routes.OUR_WORK} onClick={toggleMenu}>our work</ActiveLink>
        <ActiveLink href={Routes.PRIVACY_POLICY} onClick={toggleMenu}>privacy policy</ActiveLink>
        <ActiveLink href={Routes.TERMS_OF_SERVICE} onClick={toggleMenu}>terms of service</ActiveLink>
      </div>
    </div>
  )
}

export default MobileNav;
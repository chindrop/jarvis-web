'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

type ActiveLinkProps = {
    href: string;
    onClick?: () => void;
    children: React.ReactNode;
}

const ActiveLink = ({ href, onClick, children }: ActiveLinkProps) => {
    const pathname = usePathname();
    const isActive = pathname === href;

    return (
        <Link
            href={href}
            onClick={onClick}
            className={`
                flex items-center gap-2 cursor-pointer hover:opacity-60
                px-4 py-2 xl:py-1 uppercase
                ${isActive ? 'text-primary-color decoration-primary-color underline underline-offset-8' : ''}
        `}
        >
            {children}
        </Link>
    );
};

export default ActiveLink;
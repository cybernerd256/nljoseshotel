'use client';

import { usePathname } from 'next/navigation';

const Navbar = () => {
    const pathname = usePathname();

    const isActive = (path) => pathname === path;

    return (
        <nav>
            <ul>
                <li className={isActive('/') ? 'active' : ''}><a href="/">Home</a></li>
                <li className={isActive('/about') ? 'active' : ''}><a href="/about">About</a></li>
                <li className={isActive('/services') ? 'active' : ''}><a href="/services">Services</a></li>
                <li className={isActive('/contact') ? 'active' : ''}><a href="/contact">Contact</a></li>
            </ul>
        </nav>
    );
};

export default Navbar;
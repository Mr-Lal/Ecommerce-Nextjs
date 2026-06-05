"use client";
import Image from 'next/image';
import React, { useState } from 'react';
import { IoSearchOutline } from "react-icons/io5";
import { FiUser } from "react-icons/fi";
import { RiShoppingBag2Line } from "react-icons/ri";
import { dmSans, playfair } from '@/app/fonts';
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5"; 
const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className='w-full pt-5  text-[#1A1A1A] relative z-999'>
            {/* Desktop menu  */}
            <div className='items-center justify-between hidden w-full px-5 md:flex' id='nav-desktop'>
                <div className='flex items-center gap-0.5'>
                    <Image
                        src="/logo.png"
                        alt="kamaliabeautyhub"
                        width={40}
                        height={40}
                         className="w-auto h-auto"
                    />
                    <h2 className={`${playfair.className} text-xl`}>Glowora</h2>
                </div>
                <div className='nav-links'>
                    <ul id='navbar' className={`${dmSans.className} flex items-center justify-between gap-5`}>
                        <li className='cursor-pointer'>Home</li>
                        <li className='cursor-pointer'>Shop</li>
                        <li className='cursor-pointer'>Categories</li>
                        <li className='cursor-pointer'>About Us</li>
                        <li className='cursor-pointer'>Blogs</li>
                        <li className='cursor-pointer'>Contact</li>
                    </ul>
                </div>
                <div className='flex items-center justify-between gap-4 text-xl'>
                    <span className='cursor-pointer'><IoSearchOutline /></span>
                    <span className='cursor-pointer'><FiUser /></span>
                    <span className='cursor-pointer'><RiShoppingBag2Line /></span>
                </div>
            </div>

            {/* Mobile menu header */}
            <div className='flex items-center justify-between w-full px-4 md:hidden'>
                <div className='cursor-pointer'>
                    <GiHamburgerMenu onClick={() => setMenuOpen(true)} />
                </div>
                <div className='flex items-center gap-3'>
                    <h2 className={`${playfair.className} text-xl`}>Glowora</h2>
                </div>
                <div className='flex items-center justify-between gap-2 text-xl'>
                    <span className='cursor-pointer'><IoSearchOutline /></span>
                    <span className='cursor-pointer'><RiShoppingBag2Line /></span>
                </div>
            </div>

            {/* Mobile Menu Links - Slide from left */}
            <div className={`fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${menuOpen ? 'translate-x-0' : '-translate-x-full'} md:hidden`}>
                <div className='flex justify-end p-4'>
                    <button onClick={() => setMenuOpen(false)} className='text-2xl'>
                        <IoClose />
                    </button>
                </div>
                <div className='flex flex-col gap-6 pl-6 mt-4'>
                    <ul className={`${dmSans.className} flex flex-col gap-6 text-lg`}>
                        <li className='cursor-pointer hover:text-gray-600'>Home</li>
                        <li className='cursor-pointer hover:text-gray-600'>Shop</li>
                        <li className='cursor-pointer hover:text-gray-600'>Categories</li>
                        <li className='cursor-pointer hover:text-gray-600'>About Us</li>
                        <li className='cursor-pointer hover:text-gray-600'>Blogs</li>
                        <li className='cursor-pointer hover:text-gray-600'>Contact</li>
                    </ul>
                    {/* Optional: Add mobile user profile link */}
                    <div className='flex items-center gap-4 mt-4 text-xl'>
                        <span className='cursor-pointer'><FiUser /></span>
                        <span className='cursor-pointer'>Profile</span>
                    </div>
                </div>
            </div>

            {/* Overlay to close menu when clicking outside */}
            {menuOpen && (
                <div
                    className='fixed inset-0 z-40 bg-black opacity-50 md:hidden'
                    onClick={() => setMenuOpen(false)}
                ></div>
            )}
        </nav>
    );
};

export default Navbar;
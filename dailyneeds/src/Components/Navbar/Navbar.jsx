import React, { useState } from 'react'
import { FaHeart } from "react-icons/fa";
import { FaShoppingBag } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import { IoMenuSharp } from "react-icons/io5";

const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false);

    const toggleMenu = () => {

        setShowMenu(showMenu)
    }
    return (
        <header className='bg-white fixed top-0 right-0 left-0 '>
            <nav className='bg-red-300 max-w-[1400px]mx-auto px-5 md:h-[14vh] h-[12vh] flex justify-between items-center'>
                {/*Logo*/}
                <a href='#' className='text-3xl font-semibold'>Daily<span className='text-orange-700 uppercase'>N</span>eeds</a>
                {/*Desktop Menu*/}
                <ul className='md:flex items-center gap-x-15 hidden'>
                    <li><a href="#" className='font-semibold tracking-wider text-orange-500'>Home</a></li>


                    <li><a href="#" className='font-semibold tracking-wider hover:text-orange-200'>About Us</a></li>


                    <li><a href="#" className='font-semibold tracking-wider hover:text-orange-200'>Process us</a></li>


                    <li><a href="#" className='font-semibold tracking-wider hover:text-orange-200'>Contact Us</a></li>
                </ul>
                {/* Nav Action */}
                <div className='flex items-center gap-x-5'>
                    {/* Input field */}
                    <div className='flex bg-white p- border-2 border-orange-200 rounded-full '>
                        <input type="text" id="text" placeholder='search...' autoComplete='off'
                            className='flex-1 h-[6vh] px-2 focus:outline-none' />
                        <button className='bg-linear-to-b from-zinc-500 to-orange-500 white w-10 h-10 flex justify-center items-center rounded-3xl'><IoSearchOutline /></button>
                    </div>
                    <a hreaf="#" className='text-zinc-800 text-x6'>
                        <FaHeart />

                    </a>
                    <a hreaf="#" className='text-zinc-800 text6x1'>
                        <FaShoppingBag />
                    </a>
                    {/* hamburger */}
                    <a href="#" className='text-zinc-800 text-3x2s md:hidden' onClick={toggleMenu}>
                        <IoMenuSharp />

                    </a>

                </div>
                {/* Mobile Menu */}
                <ul className={`flex flex-col gap-y-10 bg-orange-500/15 backdrop-blur-xl rounded-xl p-3 items-center gap-x-15 md:hidden absolute top-30 -left-full transform -translate-x-1/ ${showMenu} ? 'left-1-2' : " "}`}>
                    <li><a href="#" className='font-semibold tracking-wider hover:text-orange-500'>Home</a></li>


                    <li><a href="#" className='font-semibold tracking-wider hover:text-orange-200'>About Us</a></li>


                    <li><a href="#" className='font-semibold tracking-wider hover:text-orange-200'>Process us</a></li>


                    <li><a href="#" className='font-semibold tracking-wider hover:text-orange-200'>Contact Us</a></li>

                    <li className='flex bg-orange-600/5  border-2 border-orange-300 rounded-full md:hidden '>
                        <input type="text" id="text" placeholder='search...' autoComplete='off'
                            className='flex-1 h-[5vh] px-1 focus:outline-none' />
                        <button className='bg-linear-to-b from-zinc-500 to-orange-200/15 white w-8 h-8 
                        flex justify-center items-center rounded-3xl'><IoSearchOutline />
                        </button>
                    </li>
                </ul>

            </nav>
        </header>
    )
}

export default Navbar

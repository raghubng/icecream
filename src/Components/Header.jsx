import React, { useState } from 'react'
import { IoMenu } from "react-icons/io5";
import { IoClose } from "react-icons/io5";

const Header = () => {
  const[isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen
  }

  const closeMenu = () => {
    setIsMenuOpen(false);
  }
  return (
    <nav className="w-full flex bg-gray-600 justify-between items-center gap-1 lg:px-16 px-6 py-4 sticky top-0 z-50"><h1 className="text-white md:text-5xl text-4xl font-Lobster">Icy <span className=" text-red-600 italic">Delights</span></h1><ul className="lg:flex justify-center items-center gap-6 hidden"><a className="text-white uppercase font-semibold cursor-pointer p-3 rounded-full hover:bg-red-600  hover:text-white font-rubik text-[15px] active">Home</a><a className=" text-white uppercase font-semibold cursor-pointer p-3 rounded-full hover:bg-red-600  hover:text-white font-rubik text-[15px]">About</a><a className=" text-white uppercase font-semibold cursor-pointer p-3 rounded-full hover:bg-red-600  hover:text-white font-rubik text-[15px]">Why Us</a><a className=" text-white uppercase font-semibold cursor-pointer p-3 rounded-full hover:bg-red-600  hover:text-white font-rubik text-[15px]">Shop</a><a className=" text-white uppercase font-semibold cursor-pointer p-3 rounded-full hover:bg-red-600  hover:text-white font-rubik text-[15px]">Contact</a></ul><button className=" bg-red-600 hover:bg-white hover:text-black text-white px-10 py-3 rounded-full font-bold transform hover:scale-105 transition-transform duration-300 cursor-pointer md:flex hidden">ORDER NOW</button><div className="flex justify-between items-center lg:hidden mt-3"><div><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 448 512" className="text-white text-3xl cursor-pointer" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M0 96C0 78.3 14.3 64 32 64H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32s14.3-32 32-32H416c17.7 0 32 14.3 32 32z"></path></svg></div></div><div className="hidden w-full h-fit bg-red-600 p-4 absolute top-[72px] left-0"><ul className="flex flex-col justify-center items-center gap-2 w-full"><a className="text-white uppercase font-semibold cursor-pointer p-2 rounded-lg  hover:text-white hover:bg-gray-600 w-full text-center active">Home</a><a className="text-white uppercase font-semibold cursor-pointer p-2 rounded-lg  hover:text-white hover:bg-gray-600 w-full text-center">About</a><a className="text-white uppercase font-semibold cursor-pointer p-2 rounded-lg  hover:text-white hover:bg-gray-600 w-full text-center">Why Us</a><a className="text-white uppercase font-semibold cursor-pointer p-2 rounded-lg  hover:text-white hover:bg-gray-600 w-full text-center">Shop</a><a className="text-white uppercase font-semibold cursor-pointer p-2 rounded-lg  hover:text-white hover:bg-gray-600 w-full text-center">Contact</a></ul></div></nav>
  )
}

export default Header
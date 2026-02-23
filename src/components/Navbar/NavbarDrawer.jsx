import React from 'react';
import { MdOutlineClose } from 'react-icons/md';
import { NavLink } from 'react-router';

const NavbarDrawer = () => {
    const links = <>
        <li><NavLink className="block px-4 py-2" to="/">Home</NavLink></li>
        <li><NavLink className="block px-4 py-2" to="/product">Product</NavLink></li>
        <li><NavLink className="block px-4 py-2" to="/product">Services</NavLink></li>
    </>
    return (
        <div className="drawer">
            <input id="my-drawer-1" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content">
                {/* Page content here */}
                <label htmlFor="my-drawer-1" className="btn drawer-button">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                </label>

            </div>
            <div className="drawer-side w-1/2 bg-[#67AE6E]">
                <label htmlFor="my-drawer-1" aria-label="close sidebar" className="btn btn-secondary absolute top-5 right-10 z-50">
                    <MdOutlineClose />
                </label>
                <ul className='pt-16 w-full space-y-2'>
                    {links}
                    <li className='md:hidden'>
                        <NavLink className='block text-sm md:text-base md:border-l-1 md:border-r-1 border-secondary px-4 font-medium hover:bg-secondary hover:text-white duration-300 py-1 rounded-md' to="/sign-up">Sign Up</NavLink>
                    </li>
                    <li className='md:hidden'>
                        <NavLink className='block text-sm md:text-base px-4 font-medium hover:bg-secondary hover:text-white duration-300 py-1 rounded-md' to="/sign-in">Sign In</NavLink>
                    </li>
                </ul>


            </div>
        </div>
    );
};

export default NavbarDrawer;
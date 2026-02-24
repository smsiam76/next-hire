import React, { useContext } from 'react';
import { IoIosNotificationsOutline } from 'react-icons/io';
import { Link, NavLink, useNavigate } from 'react-router';
import NavbarDrawer from './NavbarDrawer';
import AuthContext from '../../provider/AuthContext';

const Navbar = () => {

    const { user, logOutUser } = useContext(AuthContext);
    const navigate = useNavigate();


    const handleLogout = () => {
        console.log("log out");
        logOutUser()
            .then(() => {
                navigate("/");
                console.log("log out successfully");
            })
            .catch(error => {
                console.log(error);
            })

    }

    const links = <>
        <li><NavLink to="/" className="hover:bg-secondary hover:text-white duration-300">Home</NavLink></li>
        <li><NavLink to="/about" className="hover:bg-secondary hover:text-white duration-300" >About</NavLink></li>
    </>
    return (
        <div className="shadow-sm">
            <nav className='navbar px-5 md:max-w-11/12 lg:max-w-10/12 mx-auto'>
                <div className="navbar-start gap-x-2">
                    <div className="dropdown lg:hidden">
                        <NavbarDrawer links={links}></NavbarDrawer>
                    </div>
                    <Link to="/" className="font-bold text-lg md:text-xl text-secondary">NextHire</Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-3 font-medium">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end space-x-2 items-center">
                    <button className='px-2 font-medium hover:text-secondary duration-200 cursor-pointer '>
                        <IoIosNotificationsOutline size={20} />
                    </button>
                    {
                        user ? <>
                            <div className="dropdown dropdown-end">
                                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                    <div className="w-10 rounded-full">
                                        <img
                                            alt="Tailwind CSS Navbar component"
                                            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                                    </div>
                                </div>
                                <ul
                                    tabIndex="-1"
                                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                    <li>
                                        <Link to="/profile" className="justify-between">
                                            Profile
                                            <span className="badge">New</span>
                                        </Link>
                                    </li>
                                    <li><a>Settings</a></li>
                                    <li><a onClick={handleLogout}>Logout</a></li>
                                </ul>
                            </div>
                        </>
                            :
                            <>
                                <div className='hidden md:flex gap-3 items-center'>
                                    <Link className='block text-sm md:text-base px-2 py-1 font-medium bg-secondary text-white hover:bg-[#005F02] duration-300 rounded-md' to="/sign-up">Sign Up</Link>
                                    <span className='block w-1 h-6 bg-secondary rounded-md'></span>
                                    <Link className='block text-sm md:text-base px-2 py-1 font-medium hover:bg-secondary hover:text-white duration-300 rounded-md' to="/sign-in">Sign In</Link>
                                </div>
                            </>
                    }
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
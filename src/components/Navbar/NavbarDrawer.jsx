import React from "react";
import { CiMenuBurger } from "react-icons/ci";
import { MdOutlineClose } from "react-icons/md";
import { NavLink } from "react-router";

const NavbarDrawer = () => {
  const links = (
    <>
      <li>
        <NavLink className="block text-sm font-medium px-4 py-2" to="/">
          Home
        </NavLink>
      </li>
      <li>
        <NavLink className="block text-sm font-medium px-4 py-2" to="/product">
          Product
        </NavLink>
      </li>
      <li>
        <NavLink className="block text-sm font-medium px-4 py-2" to="/product">
          Services
        </NavLink>
      </li>
    </>
  );
  return (
    <div className="drawer  drawer-end">
      <input id="my-drawer-5" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content">
        {/* Page content here */}
        <label htmlFor="my-drawer-5" className="btn drawer-button btn-sm">
          {/* <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg> */}
          <CiMenuBurger />
        </label>
      </div>
      <div className="drawer-side ">
        <div className="w-full h-full backdrop-blur-sm"></div>
        <ul className="w-1/2 h-full space-y-2 bg-white py-4">
        <li className="flex justify-between items-center px-4">
            <h3 className="font-bold text-sm text-secondary">NextHire</h3>
            <label
            htmlFor="my-drawer-5"
            aria-label="close sidebar"
            className="btn btn-secondary btn-sm"
          >
            <MdOutlineClose />
          </label>
        </li>
        <span className="divider"></span>
          {links}
          <span className="divider"></span>
          <li className="">
            <NavLink
              className="block text-sm  px-4 font-medium hover:bg-secondary hover:text-white duration-300 py-1"
              to="/sign-up"
            >
              Sign Up
            </NavLink>
          </li>
          <li className="">
            <NavLink
              className="block text-sm px-4 font-medium hover:bg-secondary hover:text-white duration-300 py-1"
              to="/sign-in"
            >
              Sign In
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default NavbarDrawer;

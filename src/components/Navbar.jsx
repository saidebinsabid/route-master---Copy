import React, { useContext } from "react";
import logo from '../assets/logo.png'
import { FaCartPlus } from "react-icons/fa";
import { Link, NavLink } from "react-router";
import { UserContext } from "../context/UserContext";

const Navbar = () => {
  const { user, logout } = useContext(UserContext);

  const link = (
    <>
      <Link to="/"><li>Home</li></Link>
      <Link to="/about"><li>About</li></Link>
      <NavLink to="/blog"><li>Blogs</li></NavLink>
      <li>Pages</li>
      <li>Contact</li>
    </>
  );

  return (
    <div className="navbar bg-base-200 text-black sticky top-0 z-100 shadow-md">
      <div className="w-full md:w-10/12 md:mx-auto flex justify-between items-center px-4 md:px-0">

        {/* LEFT PART */}
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-blackite">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>

            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-black/60 backdrop-blur-lg rounded-box z-[1] mt-3 w-52 p-2 shadow text-blackite"
            >
              {link}
            </ul>
          </div>

          <div className="flex justify-center items-center gap-1">
            <img src={logo} alt="website-logo" className="w-10" />
            <a className="text-2xl font-semibold text-green-600 tracking-wide font-grif">
              Nest
            </a>
          </div>
        </div>

        {/* CENTER NAVLINKS */}
        <div className="navbar-center hidden lg:flex">
          <ul className="flex gap-6 text-blackite">{link}</ul>
        </div>

        {/* RIGHT SIDE */}
        <div className="navbar-end">
          <div className="flex justify-center items-center gap-6">
            
            <FaCartPlus />

            {/* IF NOT LOGGED IN */}
            {!user && (
              <Link to="/login">
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg">
                  Login
                </button>
              </Link>
            )}

            {/* IF LOGGED IN — SHOW AVATAR */}
            {user && (
              <div className="dropdown dropdown-end">
                <div tabIndex={0} className="avatar cursor-pointer">
                  <div className="w-10 rounded-full bg-green-500 flex items-center justify-center text-white">
                    {user.email[0].toUpperCase()}
                  </div>
                </div>

                <ul className="dropdown-content bg-white p-3 shadow rounded-lg w-40 mt-2">
                  <li className="text-center py-2 border-b">{user.email}</li>

                  <li>
                    <button
                      onClick={logout}
                      className="w-full text-left text-red-600 mt-2"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

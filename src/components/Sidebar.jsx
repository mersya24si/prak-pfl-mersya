import React from 'react';

// ICON
import {
  FaThLarge,
  FaListUl,
  FaHeadset,
  FaPlus,
  FaBoxOpen
} from 'react-icons/fa';

import { NavLink } from 'react-router-dom';

export default function Sidebar() {

    const menuClass = ({ isActive }) =>
    `flex cursor-pointer items-center rounded-2xl p-4 space-x-2 transition-all duration-300
    ${
      isActive
        ? "text-hijau bg-green-200 font-extrabold shadow-sm"
        : "text-gray-600 hover:text-hijau hover:bg-green-100 hover:font-bold"
    }`;

    return (
        <div
            id="sidebar"
            className="flex min-h-screen w-[320px] flex-col bg-[#F7F7F7] p-8 shadow-lg z-10"
        >

            {/* LOGO */}
            <div id="sidebar-logo" className="flex flex-col mb-4">

                <span
                    id="logo-title"
                    className="font-poppins text-[52px] leading-none text-gray-900 font-black"
                >
                    Sedap <b id="logo-dot" className="text-hijau">.</b>
                </span>

                <span
                    id="logo-subtitle"
                    className="font-semibold text-gray-400 text-sm mt-3"
                >
                    Modern Admin Dashboard
                </span>
            </div>

            {/* MENU */}
            <div id="sidebar-menu" className="mt-12">

                <ul id="menu-list" className="space-y-4">

                    {/* DASHBOARD */}
                    <li>
                        <NavLink
                            id="menu-1"
                            to="/"
                            className={menuClass}
                        >
                            <FaThLarge className="mr-4 text-lg" />
                            Dashboard
                        </NavLink>
                    </li>

                    {/* ORDERS */}
                    <li>
                        <NavLink
                            id="menu-2"
                            to="/orders"
                            className={menuClass}
                        >
                            <FaListUl className="mr-4 text-lg" />
                            Orders
                        </NavLink>
                    </li>

                    {/* CUSTOMERS */}
                    <li>
                        <NavLink
                            id="menu-3"
                            to="/customers"
                            className={menuClass}
                        >
                            <FaHeadset className="mr-4 text-lg" />
                            Customers
                        </NavLink>
                    </li>

                    {/* PRODUCTS */}
                    <li>
                        <NavLink
                            id="menu-4"
                            to="/products"
                            className={menuClass}
                        >
                            <FaBoxOpen className="mr-4 text-lg" />
                            Product
                        </NavLink>
                    </li>

                </ul>
            </div>

            {/* FOOTER */}
            <div id="sidebar-footer" className="mt-auto">

                <div
                    id="footer-card"
                    className="bg-hijau p-5 rounded-2xl shadow-lg mb-6 flex items-center justify-between"
                >

                    {/* TEXT */}
                    <div
                        id="footer-text"
                        className="text-white text-[11px] leading-relaxed w-[60%]"
                    >

                        <p className="mb-4">
                            Please organize your menus through button below!
                        </p>

                        {/* BUTTON */}
                        <div
                            id="add-menu-button"
                            className="inline-flex justify-center items-center px-4 py-2 bg-white rounded-xl cursor-pointer text-gray-800 font-bold hover:bg-gray-100 transition"
                        >
                            <FaPlus className="mr-2 text-[10px]" />
                            Add Menus
                        </div>

                    </div>

                    {/* IMAGE */}
                    <div className="w-[35%] flex justify-end">

                        <img
                            id="footer-avatar"
                            src="https://i.pinimg.com/736x/eb/1a/a3/eb1aa3402f25e31422b083bc4c65e49d.jpg"
                            alt="avatar"
                            className="w-20 h-20 rounded-full border-2 border-white/50 object-cover"
                        />

                    </div>
                </div>

                {/* COPYRIGHT */}
                <div className="flex flex-col">

                    <span
                        id="footer-brand"
                        className="font-bold text-gray-400 text-sm"
                    >
                        Sedap Restaurant Admin Dashboard
                    </span>

                    <p
                        id="footer-copyright"
                        className="font-light text-gray-400 text-xs mt-1"
                    >
                        &copy; 2025 All Right Reserved
                    </p>

                </div>
            </div>

        </div>
    );
}
"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { FiLogOut } from "react-icons/fi"; // ใช้ react-icons

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="navbar bg-base-100 shadow-md">
      {/* Logo */}
      <div className="flex-1">
        <Link href="/" className="btn btn-ghost normal-case text-xl">
          Hotel+
        </Link>
      </div>

      {/* Hamburger menu สำหรับมือถือ */}
      <div className="flex-none md:hidden">
        <button
          className="btn btn-square btn-ghost"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Menu สำหรับ desktop */}
      <div
        className={`flex-none md:flex items-center space-x-4 ${
          isOpen ? "block" : "hidden"
        } md:block`}
      >
        <a href="/home" className="hover:bg-gray-100 p-2 rounded">
          Home
        </a>
        <a href="/rooms" className="hover:bg-gray-100 p-2 rounded">
          Rooms
        </a>
        <a href="/bookings" className="hover:bg-gray-100 p-2 rounded">
          Bookings
        </a>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="btn btn-ghost btn-circle"
          >
            <FiLogOut size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

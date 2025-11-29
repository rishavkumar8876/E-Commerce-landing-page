"use client";

import { Menu, MapPin, Search, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="w-full sticky top-0 z-50 shadow-sm bg-[#131921] text-white">
      {/* TOP NAVBAR */}
      <div className="flex items-center justify-between px-6 py-3 gap-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="TrendMart"
            width={100}
            height={40}
            className="object-contain"
          />
        </Link>

        {/* Deliver Section */}
        <div className="hidden lg:flex items-center gap-1 cursor-pointer">
          <MapPin className="w-5 h-5 text-white" />
          <div>
            <p className="text-xs text-gray-300">Deliver to</p>
            <p className="text-sm font-semibold text-white">India</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex flex-1 max-w-xl items-center rounded-md overflow-hidden">
          <select className="bg-gray-200 text-black px-3 py-2 text-sm outline-none">
            <option>All</option>
          </select>

          <input
            className="flex-1 px-3 py-2 text-sm outline-none text-black bg-white"
            placeholder="Search Products"
          />

          <button className="bg-yellow-500 px-4 py-2 text-black flex items-center justify-center">
            <Search className="w-5 h-5" />
          </button>
        </div>

        {/* Account & Lists */}
        <div className="hidden lg:block cursor-pointer">
          <p className="text-xs">Hello, sign in</p>
          <p className="text-sm font-semibold">Account & Lists</p>
        </div>

        {/* Returns & Orders */}
        <div className="hidden lg:block cursor-pointer">
          <p className="text-xs">Returns</p>
          <p className="text-sm font-semibold">& Orders</p>
        </div>

        {/* Cart */}
        <div className="flex items-center gap-1 cursor-pointer">
          <ShoppingCart className="w-6 h-6" />
          <span className="font-semibold hidden md:block">Cart</span>
        </div>
      </div>

      {/* SECOND PANEL */}
      <div className="flex items-center gap-6 px-6 py-2 bg-[#232f3e] text-white text-sm font-medium overflow-x-auto">

        <div className="flex items-center gap-2 cursor-pointer">
          <Menu className="w-5 h-5 cursor-pointer hover:text-yellow-400" />
          <span className="cursor-pointer hover:text-yellow-400" >All</span>
        </div>

        <div className="flex gap-6">
          <p className="cursor-pointer hover:text-yellow-400">Today's Deals</p>
          <p className="cursor-pointer hover:text-yellow-400">Customer Service</p>
          <p className="cursor-pointer hover:text-yellow-400">Registry</p>
          <p className="cursor-pointer hover:text-yellow-400">Gift Cards</p>
          <p className="cursor-pointer hover:text-yellow-400">Sell</p>
        </div>

        <div className="ml-auto text-yellow-400 font-semibold whitespace-nowrap cursor-pointer">
          Shop deals in Electronics
        </div>
      </div>
    </div>
  );
}

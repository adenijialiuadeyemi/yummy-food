"use client";

import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiSearch, FiShoppingBag, FiX } from "react-icons/fi";
import CartSidebar from "./CartSidebar";
import { useAuthModal } from "@/store/AuthModalStore";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/restaurants", label: "Restaurants" },
  { href: "/menu", label: "Menu" },
  { href: "/orders", label: "My Orders" },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
        <FiShoppingBag size={21} />
      </div>

      <span className="text-xl font-bold tracking-tight text-text">
        Yummy<span className="text-primary">Food</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false)

    const {openLogin} = useAuthModal()
  return (
    <nav className="relative z-40 bg-white">
      <div className="flex items-center justify-between px-6 py-4 md:px-16 lg:px-24 xl:px-32">
        {/* logo */}
        <Logo />

        {/* everything else, always grouped on the right */}
        <div className="ml-auto flex items-center gap-10">
          {/* desktop links */}
          <div className="hidden items-center gap-8 sm:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition hover:text-primary ${
                  link.href === "/" ? "text-text" : "text-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* desktop search, cart, login */}
          <div className="hidden items-center gap-4 sm:flex">
            <div className="hidden items-center gap-2 rounded-full border border-border bg-background px-4 lg:flex">
              <FiSearch size={16} className="text-muted" />
              <input
                type="text"
                placeholder="Search food..."
                className="w-36 bg-transparent py-2 text-sm outline-none placeholder:text-muted"
              />
            </div>

            {/* cart with badge */}
            <button onClick={()=>setCartOpen(true)} type="button" className="relative cursor-pointer">
              <FiShoppingBag
                size={23}
                className="text-muted transition hover:text-primary"
              />
              <span className="absolute -right-3 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-medium text-white">
                3
              </span>
            </button>

            <button
              type="button"
              onClick={openLogin}
              className="cursor-pointer rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
            >
              Login
            </button>
          </div>

          {/* mobile hamburger */}
          {!open && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="rounded-lg p-2 text-muted transition hover:bg-background hover:text-primary sm:hidden"
            >
              <FiMenu size={23} />
            </button>
          )}
        </div>
      </div>

      {/* mobile menu panel */}
      {open && (
        <div className="absolute left-0 top-0 z-50 flex w-full flex-col gap-5 border-b border-border bg-white px-6 py-4 shadow-md sm:hidden">
          <div className="flex items-center justify-between">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="rounded-lg p-2 text-muted transition hover:bg-background hover:text-primary"
            >
              <FiX size={23} />
            </button>
          </div>

          <div className="flex flex-col gap-5 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-sm font-medium transition hover:text-primary ${
                  link.href === "/" ? "text-text" : "text-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* mobile search */}
            <div className="flex w-full items-center gap-2 rounded-full border border-border bg-background px-4">
              <FiSearch size={16} className="text-muted" />
              <input
                type="text"
                placeholder="Search food..."
                className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-muted"
              />
            </div>

            {/* mobile cart */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 text-sm font-medium text-text transition hover:text-primary"
            >
              <span className="relative">
                <FiShoppingBag size={21} />
                <span className="absolute -right-2.5 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-medium text-white">
                  3
                </span>
              </span>
              <span>Cart</span>
            </button>

            <button
              type="button"
              onClick={openLogin}
              
              className="w-full rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
            >
              Login
            </button>
          </div>
        </div>
      )}

      <CartSidebar onClose={()=> setCartOpen(false)} open={cartOpen} />
    </nav>
  );
}
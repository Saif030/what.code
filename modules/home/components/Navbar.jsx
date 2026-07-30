"use client";

import { useState } from "react";
import Link from "next/link";
import { Code2, Menu, X } from "lucide-react";
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";

const navLinks = [
  { name: "Problems", href: "/problems" },
  { name: "About", href: "/about" },
  { name: "Profile", href: "/profile" },
  { name: "Interview", href: "/interview" },
];

export default function Navbar({ userRole }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500">
            <Code2 className="h-5 w-5 text-slate-950" />
          </div>

          <span className="text-xl font-bold tracking-tight text-white">
            Code<span className="text-emerald-400">Master</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-400 transition-colors hover:text-emerald-400"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Auth */}
        <div className="hidden items-center gap-3 md:flex">
          <Show when="signed-out">
            <SignInButton>
              <button className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-emerald-500 hover:text-white cursor-pointer">
                Sign In
              </button>
            </SignInButton>

            <SignUpButton>
              <button className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 cursor-pointer">
                Get Started
              </button>
            </SignUpButton>
          </Show>

          <Show when="signed-in">
            {userRole?.data?.role === 'ADMIN' ? <button className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 cursor-pointer">Create Problem</button> : null}
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "h-10 w-10",
                },
              }}
            />
          </Show>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="rounded-md p-2 text-slate-400 md:hidden"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-b border-slate-800 bg-slate-900 md:hidden">
          <div className="space-y-4 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-slate-300 hover:text-emerald-400"
              >
                {link.name}
              </Link>
            ))}

            <Show when="signed-out">
              <div className="flex flex-col gap-3 pt-4">
                <SignInButton>
                  <button className="w-full rounded-lg border border-slate-700 py-2 text-sm font-medium text-slate-300 cursor-pointer">
                    Sign In
                  </button>
                </SignInButton>

                <SignUpButton>
                  <button className="w-full rounded-lg bg-emerald-500 py-2 text-sm font-semibold text-slate-950 cursor-pointer">
                    Get Started
                  </button>
                </SignUpButton>
              </div>
            </Show>

            <Show when="signed-in">
              <div className="flex justify-center pt-4">
                {userRole?.data?.role === 'ADMIN' ? <button className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 cursor-pointer">Create Problem</button> : null}
                <UserButton />
              </div>
            </Show>
          </div>
        </div>
      )}
    </nav>
  );
}
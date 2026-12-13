"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    BookOpen,
    Menu,
    X,
    UserRound,
    LogOut,
    ChevronDown,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import Image from "next/image";

export default function Navbar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const router = useRouter();

    // Check user login status
    const { data: session, isPending } = authClient.useSession();

    const isLoggedIn = !!session?.user;

    // Public navigation links
    const publicLinks = [
        { name: "Home", href: "/" },
        { name: "All Books", href: "/books" },
    ];

    // Private navigation links
    const privateLinks = [
        { name: "Add Book", href: "/add-book" },
        { name: "My Books", href: "/my-books" },
        { name: "My Borrows", href: "/my-borrows" },
    ];

    // Logout function
    async function handleLogout() {
        await authClient.signOut();

        setIsProfileOpen(false);
        setIsMenuOpen(false);

        router.push("/login");
    }

    return (
        <nav className="w-full border-b border-green-100 bg-white shadow-sm">

            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">

                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-2"
                    onClick={() => setIsMenuOpen(false)}
                >
                    <div className="rounded-lg bg-linear-to-br from-green-600 to-teal-500 p-2">
                        <BookOpen size={26} className="text-white" />
                    </div>

                    <span className="text-2xl font-bold text-green-800">
                        Book<span className="text-amber-600">Nook</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-2 md:flex">

                    {publicLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="rounded-lg px-3 py-2 font-medium text-gray-700 transition hover:bg-green-50 hover:text-green-700"
                        >
                            {link.name}
                        </Link>
                    ))}

                    {!isPending && isLoggedIn && (
                        <>
                            {privateLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="rounded-lg px-3 py-2 font-medium text-gray-700 transition hover:bg-green-50 hover:text-green-700"
                                >
                                    {link.name}
                                </Link>
                            ))}

                            {/* Profile Dropdown */}
                            <div className="relative">

                                <button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-green-50"
                                >
                                    {session.user.image ? (
                                        <Image
                                            src={session.user.image}
                                            alt="Profile"
                                            className="h-9 w-9 rounded-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-700 text-white">
                                            <UserRound size={20} />
                                        </div>
                                    )}

                                    <span className="font-medium text-gray-700">
                                        {session.user.name}
                                    </span>

                                    <ChevronDown size={16} />
                                </button>

                                {isProfileOpen && (
                                    <div className="absolute right-0 z-50 mt-2 w-48 rounded-lg border bg-white p-2 shadow-lg">

                                        <p className="px-3 py-2 font-semibold text-green-800">
                                            {session.user.name}
                                        </p>

                                        <Link
                                            href="/profile"
                                            onClick={() => setIsProfileOpen(false)}
                                            className="block rounded-md px-3 py-2 text-gray-700 hover:bg-green-50"
                                        >
                                            My Profile
                                        </Link>

                                        <button
                                            onClick={handleLogout}
                                            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-red-600 hover:bg-red-50"
                                        >
                                            <LogOut size={17} />
                                            Logout
                                        </button>

                                    </div>
                                )}

                            </div>
                        </>
                    )}

                    {!isPending && !isLoggedIn && (
                        <>
                            <Link
                                href="/login"
                                className="rounded-lg border border-green-700 px-4 py-2 font-semibold text-green-700 hover:bg-green-50"
                            >
                                Login
                            </Link>

                            <Link
                                href="/register"
                                className="rounded-lg bg-green-700 px-4 py-2 font-semibold text-white hover:bg-green-800"
                            >
                                Register
                            </Link>
                        </>
                    )}

                </div>

                
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="rounded-lg bg-green-50 p-2 text-green-700 hover:bg-green-100 md:hidden"
                    aria-label="Toggle navigation menu"
                    aria-expanded={isMenuOpen}
                >
                    {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
                </button>

            </div>

            
            {isMenuOpen && (
                <div className="flex flex-col gap-2 border-t border-green-100 bg-green-50 px-5 py-4 md:hidden">

                    {publicLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsMenuOpen(false)}
                            className="rounded-lg px-4 py-3 font-medium text-green-900 hover:bg-green-100"
                        >
                            {link.name}
                        </Link>
                    ))}

                    {!isPending && isLoggedIn && (
                        <>
                            {privateLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="rounded-lg px-4 py-3 font-medium text-green-900 hover:bg-green-100"
                                >
                                    {link.name}
                                </Link>
                            ))}

                            <div className="border-t border-green-200 pt-3">

                                <p className="px-4 py-2 font-semibold text-green-800">
                                    {session.user.name}
                                </p>

                                <Link
                                    href="/profile"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block rounded-lg px-4 py-3 text-green-900 hover:bg-green-100"
                                >
                                    My Profile
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="flex w-full items-center gap-2 rounded-lg px-4 py-3 text-red-600 hover:bg-red-100"
                                >
                                    <LogOut size={18} />
                                    Logout
                                </button>

                            </div>
                        </>
                    )}

                    {!isPending && !isLoggedIn && (
                        <>
                            <Link
                                href="/login"
                                onClick={() => setIsMenuOpen(false)}
                                className="rounded-lg px-4 py-3 font-semibold text-green-800 hover:bg-green-100"
                            >
                                Login
                            </Link>

                            <Link
                                href="/register"
                                onClick={() => setIsMenuOpen(false)}
                                className="rounded-lg bg-green-700 px-4 py-3 font-semibold text-white hover:bg-green-800"
                            >
                                Register
                            </Link>
                        </>
                    )}

                </div>
            )}

        </nav>
    );
}

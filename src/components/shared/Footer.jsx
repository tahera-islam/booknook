import Link from "next/link";
import {
    BookOpen,
    Mail,
    Phone,
    MapPin,
} from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
    return (
        <footer className=" text-white w-full bg-white" >

            <div className=" bg-green-950 mx-auto  grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">

                {/* Logo and About */}
                <div>
                    <Link href="/" className="mb-4 flex items-center gap-2">

                        <div className="rounded-lg bg-linear-to-br from-green-500 to-teal-400 p-2">
                            <BookOpen size={26} className="text-white" />
                        </div>

                        <span className="text-2xl font-bold">
                            Book<span className="text-amber-400">Nook</span>
                        </span>

                    </Link>

                    <p className="mt-4 text-sm leading-7 text-green-100">
                        BookNook is your online library where you can
                        discover amazing books, explore knowledge,
                        and enjoy reading.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h2 className="mb-5 text-lg font-bold text-amber-400">
                        Quick Links
                    </h2>

                    <ul className="space-y-3 text-sm text-green-100">

                        <li>
                            <Link href="/" className="hover:text-amber-400">
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link href="/books" className="hover:text-amber-400">
                                All Books
                            </Link>
                        </li>

                        <li>
                            <Link href="/add-book" className="hover:text-amber-400">
                                Add Book
                            </Link>
                        </li>

                        <li>
                            <Link href="/my-books" className="hover:text-amber-400">
                                My Books
                            </Link>
                        </li>

                        <li>
                            <Link href="/my-borrows" className="hover:text-amber-400">
                                My Borrows
                            </Link>
                        </li>

                    </ul>
                </div>

                {/* Contact Information */}
                <div>
                    <h2 className="mb-5 text-lg font-bold text-amber-400">
                        Contact Us
                    </h2>

                    <ul className="space-y-4 text-sm text-green-100">

                        <li className="flex items-center gap-3">
                            <Mail size={18} className="text-amber-400" />
                            <span>info@booknook.com</span>
                        </li>

                        <li className="flex items-center gap-3">
                            <Phone size={18} className="text-amber-400" />
                            <span>+880 1234-567890</span>
                        </li>

                        <li className="flex items-center gap-3">
                            <MapPin size={18} className="text-amber-400" />
                            <span>Dhaka, Bangladesh</span>
                        </li>

                    </ul>
                </div>

                {/* Social Links */}
                <div>
                    <h2 className="mb-5 text-lg font-bold text-amber-400">
                        Follow Us
                    </h2>

                    <p className="mb-5 text-sm leading-6 text-green-100">
                        Stay connected with BookNook and explore
                        more reading opportunities.
                    </p>

                    <div className="flex gap-3">

                        <a
                            href="https://www.facebook.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                            className="rounded-full bg-green-800 p-3 transition hover:bg-amber-500"
                        >
                            <FaFacebookF size={20} />
                        </a>

                        <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                            className="rounded-full bg-green-800 p-3 transition hover:bg-amber-500"
                        >
                            <FaInstagram size={20} />
                        </a>

                        <a
                            href="https://twitter.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Twitter"
                            className="rounded-full bg-green-800 p-3 transition hover:bg-amber-500"
                        >
                            <FaXTwitter size={18} />
                        </a>

                    </div>
                </div>

            </div>

            {/* Copyright */}
            <div className="border-t border-green-800 px-4 py-5 text-center">

                <p className="text-sm text-green-200">
                    © 2026 BookNook. All Rights Reserved.
                </p>

            </div>

        </footer>
    );
}

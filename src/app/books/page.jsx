"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import API_URL from "@/lib/api";

const BooksPage = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        document.title = "BookNook | All Books";
        const getBooks = async () => {
            const response = await fetch(`${API_URL}/books`);
            const result = await response.json();

            if (response.ok) {
                setBooks(result);
            }

            setLoading(false);
        };

        getBooks();
    }, []);

    return (
        <main className="min-h-screen bg-green-50 px-4 py-12">
            <div className="mx-auto max-w-6xl">

                <h1 className="mb-3 text-center text-3xl font-bold text-green-800">
                    All Books
                </h1>

                <p className="mb-10 text-center text-gray-600">
                    Explore our book collection.
                </p>

                {loading ? (
                    <p className="text-center">Loading books...</p>
                ) : books.length === 0 ? (
                    <p className="text-center">No books available.</p>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {books.map((book) => (
                            <div
                                key={book._id}
                                className="rounded-xl bg-white p-5 shadow"
                            >
                                <Image
                                    src={book.image}
                                    alt={book.title}
                                    width={400}
                                    height={300}
                                    className="mb-4 h-48 w-full rounded-lg object-cover"
                                />

                                <h2 className="text-xl font-bold text-green-800">
                                    {book.title}
                                </h2>

                                <p className="mt-2 text-gray-600">
                                    Author: {book.author}
                                </p>

                                <p className="text-gray-600">
                                    Category: {book.category}
                                </p>

                                <Link
                                    href={`/books/${book._id}`}
                                    className="mt-4 inline-block rounded-lg bg-green-700 px-5 py-2 font-semibold text-white hover:bg-green-800"
                                >
                                    View Details
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
};

export default BooksPage;

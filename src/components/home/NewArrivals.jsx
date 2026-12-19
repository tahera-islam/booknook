"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const NewArrivals = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getLatestBooks = async () => {
            try {
                const response = await fetch("http://localhost:5000/books");
                const result = await response.json();

                if (response.ok) {
                    const latestBooks = [...result]
                        .sort(
                            (a, b) =>
                                new Date(b.createdAt) - new Date(a.createdAt)
                        )
                        .slice(0, 6);

                    setBooks(latestBooks);
                }
            } catch (error) {
                console.log("Failed to load books:", error);
            } finally {
                setLoading(false);
            }
        };

        getLatestBooks();
    }, []);

    return (
        <section className="max-w-7xl mx-auto px-4 py-16">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-800">
                    New Arrivals
                </h2>
                <p className="text-gray-500 mt-2">
                    Explore our latest collection of books.
                </p>
            </div>

            {loading ? (
                <p className="text-center">Loading books...</p>
            ) : books.length === 0 ? (
                <p className="text-center">No books available.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {books.map((book) => (
                        <div
                            key={book._id}
                            className="border rounded-xl p-4 shadow-sm"
                        >
                            <div className="relative w-full h-64 mb-4">
                                {book.image ? (
                                    <Image
                                        src={book.image}
                                        alt={book.title || "Book cover"}
                                        fill
                                        className="object-cover rounded-lg"
                                        unoptimized
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded-lg">
                                        <span className="text-gray-500">No Image Available</span>
                                    </div>
                                )}
                            </div>

                            <h3 className="text-xl font-semibold">
                                {book.title}
                            </h3>

                            <p className="text-gray-600 mt-1">
                                Author: {book.author}
                            </p>

                            <p className="text-gray-500">
                                Category: {book.category}
                            </p>

                            <Link
                                href={`/books/${book._id}`}
                                className="inline-block mt-4 text-blue-600 font-semibold"
                            >
                                View Details
                            </Link>
                        </div>
                    ))}
                </div>
            )}

            <div className="text-center mt-10">
                <Link
                    href="/books"
                    className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                >
                    See All Books
                </Link>
            </div>
        </section>
    );
}

export default NewArrivals;
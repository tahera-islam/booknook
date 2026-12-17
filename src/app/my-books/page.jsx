"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";

const MyBooksPage = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getMyBooks = async () => {
            const { data, error } = await authClient.token();

            if (error || !data?.token) {
                setLoading(false);
                return;
            }

            const response = await fetch("http://localhost:5000/my-books", {
                headers: {
                    Authorization: `Bearer ${data.token}`,
                },
            });

            const result = await response.json();

            if (response.ok) {
                setBooks(result);
            }

            setLoading(false);
        };

        getMyBooks();
    }, []);

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-green-50 px-4 py-12">
                <div className="mx-auto max-w-6xl">
                    <h1 className="mb-8 text-center text-3xl font-bold text-green-800">
                        My Books
                    </h1>

                    {loading ? (
                        <p className="text-center">Loading books...</p>
                    ) : books.length === 0 ? (
                        <p className="text-center text-gray-600">
                            You have not added any books yet.
                        </p>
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

                                    <div className="mt-4">
                                        <Link
                                            href={`/edit-book/${book._id}`}
                                            className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700"
                                        >
                                            Edit
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </ProtectedRoute>
    );
};

export default MyBooksPage;

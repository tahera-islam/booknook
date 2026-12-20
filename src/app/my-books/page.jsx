"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import API_URL from "@/lib/api";

const MyBooksPage = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedBook, setSelectedBook] = useState(null);

    useEffect(() => {
        document.title = "BookNook | My Books";
        const getMyBooks = async () => {
            const { data, error } = await authClient.token();

            if (error || !data?.token) {
                setLoading(false);
                return;
            }

            const response = await fetch(`${API_URL}/my-books`, {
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


    const handleDelete = async () => {
        const { data, error } = await authClient.token();

        if (error || !data?.token) {
            console.log("Token Error:", error);
            return;
        }

        const response = await fetch(
            `${API_URL}/books/${selectedBook._id}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${data.token}`,
                },
            }
        );

        const result = await response.json();

        if (response.ok) {
            setBooks(books.filter((book) => book._id !== selectedBook._id));
            setSelectedBook(null);
        } else {
            console.log("Delete Error:", result);
        }
    };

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

                                    <div className="mt-4 flex gap-3">
                                        <Link
                                            href={`/edit-book/${book._id}`}
                                            className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() => setSelectedBook(book)}
                                            className="rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {selectedBook && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
                        <h2 className="mb-3 text-2xl font-bold text-red-600">
                            Delete Book?
                        </h2>

                        <p className="mb-6 text-gray-600">
                            Are you sure you want to delete "{selectedBook.title}"?
                            This action cannot be undone.
                        </p>

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setSelectedBook(null)}
                                className="rounded-lg bg-gray-200 px-5 py-2 font-semibold text-gray-700 hover:bg-gray-300"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDelete}
                                className="rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700"
                            >
                                Confirm Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </ProtectedRoute>
    );
};

export default MyBooksPage;


"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";

const BookDetailsContent = () => {
    const params = useParams();
    const bookId = params.id;

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getBook = async () => {
            const response = await fetch(
                `http://localhost:5000/books/${bookId}`
            );

            const result = await response.json();

            if (response.ok) {
                setBook(result);
            }

            setLoading(false);
        };

        getBook();
    }, [bookId]);

    if (loading) {
        return <p className="py-20 text-center">Loading book...</p>;
    }

    if (!book) {
        return <p className="py-20 text-center">Book not found!</p>;
    }

    return (
        <main className="min-h-screen bg-green-50 px-4 py-12">
            <div className="mx-auto max-w-4xl rounded-xl bg-white p-6 shadow">

                <div className="grid gap-8 md:grid-cols-2">

                    <Image
                        src={book.image}
                        alt={book.title}
                        width={500}
                        height={600}
                        className="h-80 w-full rounded-xl object-cover"
                    />

                    <div>
                        <h1 className="mb-4 text-3xl font-bold text-green-800">
                            {book.title}
                        </h1>

                        <p className="mb-3 text-gray-700">
                            <strong>Author:</strong> {book.author}
                        </p>

                        <p className="mb-3 text-gray-700">
                            <strong>Category:</strong> {book.category}
                        </p>

                        <p className="mb-3 text-gray-700">
                            <strong>Description:</strong>
                            <br />
                            {book.description}
                        </p>

                        <hr className="my-5" />

                        <h2 className="mb-3 text-xl font-bold text-green-800">
                            Book Owner
                        </h2>

                        <p className="text-gray-700">
                            <strong>Name:</strong> {book.userName || "Not available"}
                        </p>

                        <p className="text-gray-700">
                            <strong>Email:</strong> {book.userEmail || "Not available"}
                        </p>

                        <button
                            disabled
                            className="mt-6 rounded-lg bg-green-700 px-6 py-3 font-semibold text-white opacity-60"
                        >
                            Borrow Book
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
};

const BookDetailsPage = () => {
    return (
        <Suspense fallback={<p className="py-20 text-center">Loading page...</p>}>
            <BookDetailsContent />
        </Suspense>
    );
};

export default BookDetailsPage;

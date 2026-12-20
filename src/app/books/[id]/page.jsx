"use client";

import { useEffect, useState, Suspense } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import API_URL from "@/lib/api";

const BookDetailsContent = () => {
    const params = useParams();
    const bookId = params.id;

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showBorrowModal, setShowBorrowModal] = useState(false);
    const [returnDate, setReturnDate] = useState("");

    const handleBorrow = async () => {
        const { data: tokenData, error: tokenError } =
            await authClient.token();


        if (tokenError || !tokenData?.token) {
            toast.error("Please login first!");
            return;
        }

        const response = await fetch(`${API_URL}/books/${bookId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${tokenData.token}`,
            },
            body: JSON.stringify({
                bookId: book._id,
                returnDate,
            }),
        });

        const result = await response.json();

        if (response.ok) {
            setShowBorrowModal(false);
            setReturnDate("");
            toast.success("Book borrowed successfully!");
        } else {
            toast.error(result.message);
        }
    };

    useEffect(() => {
        const getBook = async () => {
            const response = await fetch(
                `${API_URL}/books/${bookId}`
            );

            const result = await response.json();

            if (response.ok) {
                setBook(result);
                document.title = `BookNook | ${result.title}`;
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
                            <strong>Total Copies:</strong> {book.totalCopies}
                        </p>

                        <p className="mb-3 text-gray-700">
                            <strong>Available Copies:</strong> {book.availableCopies}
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
                            onClick={() => setShowBorrowModal(true)}
                            disabled={book.availableCopies < 1}
                            className="mt-6 rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {book.availableCopies < 1 ? "Unavailable" : "Borrow Book"}
                        </button>
                    </div>
                </div>
            </div>
            {showBorrowModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

                        <h2 className="mb-5 text-2xl font-bold text-green-800">
                            Borrow Book
                        </h2>

                        <p className="mb-2 font-medium text-gray-700">
                            Book Title: {book.title}
                        </p>

                        <label className="mb-2 block font-medium text-gray-700">
                            Return Date
                        </label>

                        <input
                            type="date"
                            value={returnDate}
                            onChange={(e) => setReturnDate(e.target.value)}
                            min={new Date().toISOString().split("T")[0]}
                            className="w-full rounded-lg border p-3"
                        />

                        <div className="mt-6 flex justify-end gap-3">

                            <button
                                onClick={() => setShowBorrowModal(false)}
                                className="rounded-lg bg-gray-200 px-5 py-2 font-semibold"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleBorrow}
                                disabled={!returnDate}
                                className="rounded-lg bg-green-700 px-5 py-2 font-semibold text-white disabled:opacity-50"
                            >
                                Confirm Borrow
                            </button>

                        </div>

                    </div>
                </div>
            )}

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

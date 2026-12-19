"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { toast } from "sonner";

const MyBorrowsPage = () => {
    const [borrows, setBorrows] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        document.title = "BookNook | My Borrows";
        const getMyBorrows = async () => {
            const { data: tokenData, error: tokenError } =
                await authClient.token();

            if (tokenError || !tokenData?.token) {
                setLoading(false);
                return;
            }

            const response = await fetch("http://localhost:5000/borrows", {
                headers: {
                    Authorization: `Bearer ${tokenData.token}`,
                },
            });

            const result = await response.json();

            if (response.ok) {
                setBorrows(result);
            }

            setLoading(false);
        };

        getMyBorrows();
    }, []);


    const handleReturn = async (borrowId) => {
        const { data: tokenData, error: tokenError } =
            await authClient.token();

        if (tokenError || !tokenData?.token) {
            toast.error("Please login first!");
            return;
        }

        const response = await fetch(
            `http://localhost:5000/borrows/${borrowId}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${tokenData.token}`,
                },
            }
        );

        const result = await response.json();

        if (response.ok) {
            setBorrows((previousBorrows) =>
                previousBorrows.filter(
                    (borrow) => borrow._id !== borrowId
                )
            );

            toast.success("Book returned successfully!");
        } else {
            toast.error(result.message);
        }
    };


    if (loading) {
        return <p className="text-center py-10">Loading borrowed books...</p>;
    }

    return (
        <main className="max-w-6xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold mb-6 text-center">
                My Borrowed Books
            </h1>

            {borrows.length === 0 ? (
                <p className="text-center text-gray-500">
                    You have not borrowed any books yet.
                </p>
            ) : (
                <div className="space-y-4">
                    {borrows.map((borrow) => (
                        <div
                            key={borrow._id}
                            className="border rounded-lg p-4 flex gap-4 items-center"
                        >

                            <Image
                                src={borrow.bookImage}
                                alt={borrow.bookTitle}
                                width={80}
                                height={112}
                                className="w-20 h-28 object-cover rounded"
                            />


                            <div>
                                <h2 className="font-bold text-lg">
                                    {borrow.bookTitle}
                                </h2>

                                <p>
                                    Borrow Date:{" "}
                                    {new Date(borrow.borrowDate).toLocaleDateString()}
                                </p>

                                <p>
                                    Return Date:{" "}
                                    {new Date(borrow.returnDate).toLocaleDateString()}
                                </p>

                                <p className="text-sm text-green-600 mt-1">
                                    Status: {borrow.status}
                                </p>

                                {borrow.status === "borrowed" && (
                                    <button
                                        onClick={() => handleReturn(borrow._id)}
                                        className="mt-3 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                                    >
                                        Return Book
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
};

export default MyBorrowsPage;

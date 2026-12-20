"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { toast } from "sonner";
import API_URL from "@/lib/api";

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

            const response = await fetch(`${API_URL}/borrows`, {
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
            `${API_URL}/borrows/${borrowId}`, 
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
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-200">
                        <thead className="bg-blue-100">
                            <tr>
                                <th className="border p-3">Image</th>
                                <th className="border p-3">Book Title</th>
                                <th className="border p-3">Borrow Date</th>
                                <th className="border p-3">Return Date</th>
                                <th className="border p-3">Status</th>
                                <th className="border p-3">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {borrows.map((borrow) => (
                                <tr key={borrow._id} className="text-center">
                                    <td className="border p-3">
                                        <Image
                                            src={borrow.bookImage}
                                            alt={borrow.bookTitle}
                                            width={60}
                                            height={80}
                                            className="mx-auto w-14 h-20 object-cover rounded"
                                        />
                                    </td>

                                    <td className="border p-3 font-semibold">
                                        {borrow.bookTitle}
                                    </td>

                                    <td className="border p-3">
                                        {new Date(borrow.borrowDate).toLocaleDateString()}
                                    </td>

                                    <td className="border p-3">
                                        {new Date(borrow.returnDate).toLocaleDateString()}
                                    </td>

                                    <td className="border p-3">
                                        {borrow.status}
                                    </td>

                                    <td className="border p-3">
                                        {borrow.status === "borrowed" && (
                                            <button
                                                onClick={() => handleReturn(borrow._id)}
                                                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                                            >
                                                Return Book
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </main>
    );
};

export default MyBorrowsPage;

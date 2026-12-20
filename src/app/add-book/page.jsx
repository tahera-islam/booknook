"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import API_URL from "@/lib/api";

const AddBookPage = () => {
    useEffect(() => {
        document.title = "BookNook | Add Book";
    }, []);


    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [image, setImage] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [totalCopies, setTotalCopies] = useState(1);



    const handleSubmit = async (e) => {
        e.preventDefault();

        // Get JWT Token
        const { data, error } = await authClient.token();

        if (error || !data?.token) {
            console.log("Token Error:", error);
            return;
        }

        // Send book data with JWT Token
        const response = await fetch(`${API_URL}/books`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${data.token}`,
            },
            body: JSON.stringify({
                title,
                author,
                image,
                category,
                description,
                totalCopies: Number(totalCopies),
            }),
        });

        const result = await response.json();

        if (response.ok) {
            toast.success("Book added successfully!");
        } else {
            toast.error(result.message);
        }
    };



    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-green-50 px-4 py-12">
                <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-md">
                    <h1 className="mb-2 text-center text-3xl font-bold text-green-800">
                        Add a New Book
                    </h1>

                    <p className="mb-8 text-center text-gray-600">
                        Fill in the details to add a new book.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="mb-2 block font-semibold">
                                Book Title
                            </label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Enter book title"
                                required
                                className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-semibold">
                                Author Name
                            </label>
                            <input
                                type="text"
                                value={author}
                                onChange={(e) => setAuthor(e.target.value)}
                                placeholder="Enter author name"
                                required
                                className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-semibold">
                                Book Image URL
                            </label>
                            <input
                                type="url"
                                value={image}
                                onChange={(e) => setImage(e.target.value)}
                                placeholder="Enter image URL"
                                required
                                className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-semibold">
                                Category
                            </label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                required
                                className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
                            >
                                <option value="">Select a category</option>
                                <option value="Fiction">Fiction</option>
                                <option value="Science">Science</option>
                                <option value="History">History</option>
                                <option value="Kids">Kids</option>
                                <option value="Others">Others</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block font-semibold">
                                Total Copies
                            </label>

                            <input
                                type="number"
                                min="1"
                                step="1"
                                value={totalCopies}
                                onChange={(e) => setTotalCopies(e.target.value)}
                                placeholder="Enter total copies"
                                required
                                className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-semibold">
                                Description
                            </label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Write a short description"
                                rows="4"
                                required
                                className="w-full rounded-lg border p-3 outline-none focus:border-green-600"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-lg bg-green-700 py-3 font-bold text-white transition hover:bg-green-800"
                        >
                            Add Book
                        </button>

                    </form>
                </div>
            </div>
        </ProtectedRoute>
    );
}
export default AddBookPage;

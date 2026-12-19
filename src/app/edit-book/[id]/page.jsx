"use client";

import { useParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { authClient } from "@/lib/auth-client";

const EditBookContent = () => {
    const params = useParams();
    const bookId = params.id;

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);

    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [image, setImage] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");

    useEffect(() => {
        const getBook = async () => {
            const response = await fetch(
                `http://localhost:5000/books/${bookId}`
            );

            const result = await response.json();


            if (response.ok) {
                setBook(result);
                document.title = `BookNook | Edit ${result.title}`;

                setTitle(result.title);
                setAuthor(result.author);
                setImage(result.image);
                setCategory(result.category);
                setDescription(result.description);
            }


            setLoading(false);
        };

        getBook();
    }, [bookId]);

    if (loading) {
        return <p>Loading book...</p>;
    }

    if (!book) {
        return <p>Book not found!</p>;
    }


    const handleUpdate = async (e) => {
        e.preventDefault();

        const { data, error } = await authClient.token();

        if (error || !data?.token) {
            console.log("Token Error:", error);
            return;
        }

        const response = await fetch(
            `http://localhost:5000/books/${bookId}`,
            {
                method: "PATCH",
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
                }),
            }
        );

        const result = await response.json();

        console.log("Book ID:", bookId);
        console.log("Response Status:", response.status);
        console.log("Book Data:", result);

        if (response.ok) {
            alert("Book updated successfully!");
        } else {
            alert(result.message);
        }
    };



    return (
        <div className="min-h-screen bg-green-50 px-4 py-12">
            <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow">

                <h1 className="mb-6 text-center text-3xl font-bold text-green-800">
                    Edit Book
                </h1>

                <form onSubmit={handleUpdate} className="space-y-4">

                    <div>
                        <label>Book Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full rounded-lg border p-3"
                        />
                    </div>

                    <div>
                        <label>Author Name</label>
                        <input
                            type="text"
                            value={author}
                            onChange={(e) => setAuthor(e.target.value)}
                            className="w-full rounded-lg border p-3"
                        />
                    </div>

                    <div>
                        <label>Book Image URL</label>
                        <input
                            type="text"
                            value={image}
                            onChange={(e) => setImage(e.target.value)}
                            className="w-full rounded-lg border p-3"
                        />
                    </div>

                    <div>
                        <label>Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full rounded-lg border p-3"
                        >
                            <option value="">Select Category</option>
                            <option value="Fiction">Fiction</option>
                            <option value="Science">Science</option>
                            <option value="History">History</option>
                            <option value="Kids">Kids</option>
                            <option value="Others">Others</option>
                        </select>
                    </div>

                    <div>
                        <label>Book Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full rounded-lg border p-3"
                            rows="5"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-green-700 p-3 font-semibold text-white hover:bg-green-800"
                    >
                        Update Book
                    </button>

                </form>
            </div>
        </div>
    );

};

const EditBookPage = () => {
    return (
        <Suspense fallback={<p>Loading page...</p>}>
            <EditBookContent />
        </Suspense>
    );
};

export default EditBookPage;

import Link from "next/link";

const NotFound = () => {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">

            <h1 className="text-8xl font-bold text-blue-600">
                404
            </h1>

            <h2 className="text-3xl font-bold text-gray-800 mt-4">
                Page Not Found
            </h2>

            <p className="text-gray-600 mt-3">
                Sorry! The page you are looking for does not exist.
            </p>

            <Link
                href="/"
                className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
                Back to Home
            </Link>

        </div>
    );
};

export default NotFound;

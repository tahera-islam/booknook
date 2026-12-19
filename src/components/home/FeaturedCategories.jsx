import Link from "next/link";

const categories = [
    { name: "Fiction", icon: "📖", color: "bg-purple-100" },
    { name: "Science", icon: "🔬", color: "bg-blue-100" },
    { name: "History", icon: "🏛️", color: "bg-amber-100" },
    { name: "Kids", icon: "🧸", color: "bg-pink-100" },
];

const FeaturedCategories = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 py-14">

            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-800">
                    Explore Categories
                </h2>

                <p className="text-gray-500 mt-2">
                    Discover books from your favorite categories.
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

                {categories.map((category) => (
                    <Link
                        key={category.name}
                        href="/books"
                        className={`${category.color} rounded-xl p-8 text-center hover:shadow-lg transition`}
                    >
                        <div className="text-4xl mb-3">
                            {category.icon}
                        </div>

                        <h3 className="text-xl font-bold text-gray-800">
                            {category.name}
                        </h3>

                        <p className="text-sm text-gray-600 mt-2">
                            Explore Books
                        </p>
                    </Link>
                ))}

            </div>
        </section>
    );
};

export default FeaturedCategories;


const WhyChooseUs = () => {
    const features = [
        {
            icon: "📚",
            title: "Wide Collection",
            description: "Explore books from different categories and discover your next favorite read."
        },
        {
            icon: "🔄",
            title: "Easy Borrowing",
            description: "Borrow your favorite books with a simple and convenient process."
        },
        {
            icon: "❤️",
            title: "Reader Friendly",
            description: "Enjoy a simple and comfortable experience for every book lover."
        }
    ];

    return (
        <section className="bg-gray-50 py-16 px-4">
            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-gray-800">
                        Why Choose BookNook?
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Making your reading journey easier and better.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {features.map((feature) => (
                        <div
                            key={feature.title}
                            className="bg-white p-8 rounded-xl text-center shadow-sm hover:shadow-lg transition"
                        >
                            <div className="text-5xl mb-4">
                                {feature.icon}
                            </div>

                            <h3 className="text-xl font-bold text-gray-800 mb-3">
                                {feature.title}
                            </h3>

                            <p className="text-gray-600">
                                {feature.description}
                            </p>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;

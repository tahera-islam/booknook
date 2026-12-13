
// import Image from "next/image";
// import Link from "next/link";

// export default function HeroSection() {
//     return (
//         <section className="px-4 py-6 sm:px-6">
//             <div className="relative mx-auto h-65 max-w-7xl overflow-hidden rounded-lg sm:h-85 lg:h-105">

//                 {/* Background Image */}
//                 <Image
//                     src="/Images/Library.jpg"
//                     alt="Library interior"
//                     fill
//                     className="object-cover"
//                 />

//                 {/* Dark Overlay */}
//                 <div className="absolute inset-0 bg-black/45" />

//                 {/* Hero Content */}
//                 <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">

//                     <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
//                         ONLINE BOOK LIBRARY
//                     </h1>

//                     <p className="mt-3 text-sm sm:text-lg md:text-xl">
//                         Discover Books. Explore Knowledge. Enjoy Reading.
//                     </p>

//                     <Link
//                         href="/books"
//                         className="mt-6 rounded-md bg-amber-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-700 sm:text-base"
//                     >
//                         BROWSE BOOKS
//                     </Link>

//                 </div>
//             </div>
//         </section>
//     );
// }



"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const slides = [
    {
        title: "ONLINE BOOK LIBRARY",
        description: "Discover Books. Explore Knowledge. Enjoy Reading.",
    },
    {
        title: "EXPLORE A WORLD OF BOOKS",
        description: "Find Your Next Favorite Book and Start a New Journey.",
    },
    {
        title: "READ MORE, LEARN MORE",
        description: "Expand Your Knowledge with Our Amazing Book Collection.",
    },
];

export default function HeroSection() {
    return (
        <section className="px-4 py-6 sm:px-6">
            <div className="relative mx-auto h-100 max-w-7xl overflow-hidden rounded-lg">
                <Suspense
                    fallback={
                        <div className="flex h-full items-center justify-center bg-gray-200">
                            Loading slider...
                        </div>
                    }
                >
                    <Swiper
                        modules={[Autoplay, Pagination, Navigation]}
                        slidesPerView={1}
                        loop={true}
                        autoplay={{
                            delay: 4000,
                            disableOnInteraction: false,
                        }}
                        pagination={{
                            clickable: true,
                        }}
                        navigation={true}
                        className="h-full"
                    >
                        {slides.map((slide, index) => (
                            <SwiperSlide key={index}>
                                <div className="relative h-full w-full">

                                    {/* Background Image */}
                                    <Image
                                        src="/Images/Library.jpg"
                                        alt="Library interior"
                                        fill
                                        priority={index === 0}
                                        className="object-cover"
                                    />

                                    {/* Dark Overlay */}
                                    <div className="absolute inset-0 bg-black/45" />

                                    {/* Hero Content */}
                                    <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">

                                        <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
                                            {slide.title}
                                        </h1>

                                        <p className="mt-3 text-sm sm:text-lg md:text-xl">
                                            {slide.description}
                                        </p>

                                        <Link
                                            href="/books"
                                            className="mt-6 rounded-md bg-amber-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-700 sm:text-base"
                                        >
                                            BROWSE BOOKS
                                        </Link>

                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </Suspense>
            </div>
        </section>
    );
}


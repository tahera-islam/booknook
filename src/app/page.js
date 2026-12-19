import HeroSection from "@/components/home/HeroSection";
import NewArrivals from "@/components/home/NewArrivals";
import FeaturedCategories from "@/components/home/FeaturedCategories";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <NewArrivals />
      <FeaturedCategories />
    </main>
  );
}


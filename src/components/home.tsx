import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import GameCategories from "@/components/home/GameCategories";
import FeaturedProducts from "@/components/home/FeaturedProducts";

function Home() {
  return (
    <div className="min-h-screen w-full bg-background">
      <Header />
      <main>
        <HeroSection />
        <GameCategories />
        <FeaturedProducts />
      </main>
      <Footer />
    </div>
  );
}

export default Home;

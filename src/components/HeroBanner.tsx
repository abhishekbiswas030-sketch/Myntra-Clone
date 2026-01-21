import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

const banners = [
  {
    id: 1,
    title: "FLAT 50-80% OFF",
    subtitle: "On Top Brands",
    cta: "SHOP NOW",
    gradient: "from-pink-500 via-rose-400 to-orange-400",
  },
  {
    id: 2,
    title: "NEW ARRIVALS",
    subtitle: "Fresh Styles Just Dropped",
    cta: "EXPLORE NOW",
    gradient: "from-purple-500 via-pink-400 to-rose-400",
  },
  {
    id: 3,
    title: "TRENDING NOW",
    subtitle: "The Season's Must-Haves",
    cta: "DISCOVER",
    gradient: "from-orange-400 via-pink-500 to-purple-500",
  },
];

export const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % banners.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);

  return (
    <section className="relative overflow-hidden">
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {banners.map((banner) => (
          <div
            key={banner.id}
            className={`min-w-full h-[300px] sm:h-[400px] md:h-[500px] bg-gradient-to-r ${banner.gradient} flex items-center justify-center`}
          >
            <div className="text-center text-white px-4">
              <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold mb-2 drop-shadow-lg">
                {banner.title}
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl mb-6 opacity-90">
                {banner.subtitle}
              </p>
              <button className="bg-white text-foreground px-8 py-3 font-bold text-sm hover:bg-opacity-90 transition-colors shadow-lg">
                {banner.cta}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
      >
        <ChevronLeft className="h-6 w-6 text-foreground" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
      >
        <ChevronRight className="h-6 w-6 text-foreground" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

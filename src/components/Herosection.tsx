import { Play } from 'lucide-react';
import DecorativeBackground from './DecorativeBackground';
import juice from  "../assets/background_images/juice-glass.png"
import Dragonfruit from "../assets/background_images/pink_dragon_27_01_26.webp"
import sides from "../assets/foodCategories/smoothies/green power.png"
import { useRegion } from "@/contexts/RegionContext";

const heroContent = {
  india: {
    image: sides,
    alt: "Fresh dragonfruit experience",
    title: "FRESH FOOD",
    subtitle: "That Feels Right",
    description: "Some days you want comfort. Some days you want quick. Some days you just want something really good. At Pressman's, we bake our breads fresh every day, prep everything to order, and keep things simple, honest, and delicious. From hot pressed sandwiches and wraps to smoothies, coffees, bowls, and plates — it's the kind of food you come back for without thinking twice.",
    titleColor: "#134413",
    subtitleColor: "#8A2735",
    dividerColor: "#8A2735",
    buttonBorder: "#134413",
    buttonBg: "#134413",
  },
  dubai: {
    image: Dragonfruit,
    alt: "Premium sides & platters",
    title: "CRAFTED BITES",
    subtitle: "Made For You",
    description: "Experience the finest flavours crafted with passion. At Pressman's Dubai, every dish is a celebration of fresh ingredients and bold taste — from gourmet sandwiches and wraps to artisan shakes and wholesome bowls. Taste the difference that freshness makes.",
    titleColor: "#582414",
    subtitleColor: "#F5E400",
    dividerColor: "#F5E400",
    buttonBorder: "#582414",
    buttonBg: "#582414",
  },
};

const HeroSection = () => {
  const { region } = useRegion();
  const content = heroContent[region];

  return (
    <section className="relative min-h-screen overflow-hidden bg-white">
      <DecorativeBackground />
      <img 
        src={juice} 
        alt="Juice glass" 
        className="absolute top-1/4 right-10 h-auto z-0"
        loading="lazy"
        decoding="async"
      />
      <div className="container mx-auto px-4 py-8 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[calc(100vh-8rem)]">
          <div className="relative z-10 order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden image-container">
              <img
                src={content.image}
                alt={content.alt}
                className="w-full h-[400px] lg:h-[500px] object-cover image-smooth-load"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </div>

          <div className="relative z-10 order-1 lg:order-2 flex flex-col justify-center">
            <h1 className="text-1xl !md:text-3xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
              <span className="text-5xl transition-colors duration-500" style={{ color: content.titleColor }}>{content.title}</span>
              <br />
              <span className="text-5xl transition-colors duration-500" style={{ color: content.subtitleColor }}>{content.subtitle}</span>
            </h1>

            <div className="flex items-center gap-2 mb-8">
              <div className="h-px w-8 transition-colors duration-500" style={{ backgroundColor: content.dividerColor }}></div>
              <svg width="20" height="20" viewBox="0 0 20 20" className="fill-current transition-colors duration-500" style={{ color: content.dividerColor }}>
                <path d="M10 2L12 8H18L13 12L15 18L10 14L5 18L7 12L2 8H8L10 2Z" />
              </svg>
              <div className="h-px w-8 transition-colors duration-500" style={{ backgroundColor: content.dividerColor }}></div>
            </div>

            <p className="text-gray-600 text-base md:text-lg lg:text-xl leading-relaxed mb-10 max-w-2xl">
              {content.description}
            </p>

            <button className="group inline-flex items-center gap-4 bg-white border-2 rounded-full px-8 py-4 hover:bg-pink-50 transition-all duration-300 shadow-lg hover:shadow-xl w-fit" style={{ borderColor: content.buttonBorder }}>
              <div className="rounded-full p-3 group-hover:scale-110 transition-all duration-300" style={{ backgroundColor: content.buttonBg }}>
                <Play className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-gray-800 font-semibold text-lg">Order Now</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
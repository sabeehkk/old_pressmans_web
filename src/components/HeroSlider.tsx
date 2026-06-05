import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";

// Import food images for main background
import foodSandwich from "@/assets/removed_banner_bg/sandwich.webp";
import smoothi from "@/assets/removed_banner_bg/beattheheatcopy.webp";
import ceeseChilliCorn from "@/assets/removed_banner_bg/CheeseChilliCornWrap-Social2copy.webp";
import foodBurger from "@/assets/removed_banner_bg/CheeseChilliCornWrap-Social2copy.png";
import foodPizza from "@/assets/food-pizza.jpg";
import coffeImage from "@/assets/removed_banner_bg/HotChocolatecopy.webp";
import chockelateCake from "@/assets/removed_banner_bg/ChocolateCakecopy.webp";
// Import decorative elements
import chiliPeppers from "@/assets/removed_banner_bg/chilly_removedbg.png";
import tomatoes from "@/assets/removed_banner_bg/tomato_removed_bg.png";
import waterSplash from "@/assets/templateimages/bannerbottomimg.png";
import Salad from "@/assets/removed_banner_bg/ArabianSalad2copy.webp";
import sharjahshake from "@/assets/removed_banner_bg/ArabianCakeShakecopy.webp";

// Import additional decorative images for each slide
import lettuce from "@/assets/removed_banner_bg/lettucefive.png";
import corniamge from "@/assets/removed_banner_bg/cornimage.png";
import mulberry from "@/assets/removed_banner_bg/mulbberiesremovedbg.png";
import apple from "@/assets/removed_banner_bg/cherryremovedbg.png";
import coffee from "@/assets/removed_banner_bg/cofeee.png";
import shugar from "@/assets/removed_banner_bg/sugarfinal.png";
import Milk from "@/assets/removed_banner_bg/milk.png";
import vanilaicecream from "@/assets/removed_banner_bg/vanilatwo.png";

interface SlideData {
  id: number;
  themeColor: string;
  textcolor: string;
  bgColor: string;
  navTextColor?: string;
  bgGradient: string;
  mainImage: string;
  topRightImage: string;
  bottomLeftImage: string;
  headingLine1: string;
  headingLine2: string;
  headingLine3: string;
  description: string;
  buttonText: string;
  buttonVariant: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | "hero";
  imageSizeClass?: string;
  imageFit?: "object-cover" | "object-contain";
}

interface HeroSliderProps {
  onThemeChange: (color: string) => void;
}

const slides: SlideData[] = [
  {
    id: 1,
    themeColor: "#a79bac",
    bgColor: "#FFFBEB",
    textcolor: "#ffffff",
    bgGradient: "linear-gradient(135deg, #a79bac 0%, #a79bac 50%, #a79bac 100%)",
    mainImage: foodSandwich,
    topRightImage: lettuce,
    bottomLeftImage: corniamge,
    headingLine1: "Extremes are",
    headingLine2: "the EASY,",
    headingLine3: "Strive for BALANCE",
    description: "Consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.",
    buttonText: "Buy Now",
    buttonVariant: "hero"
  },
  {
    id: 2,
    themeColor: "#037a56",
    bgColor: "#ECFDF5",
    textcolor: "#ffffff",
    bgGradient: "#0A3D2E",
    mainImage: ceeseChilliCorn,
    topRightImage: chiliPeppers,
    bottomLeftImage: tomatoes,
    headingLine1: "Fresh from",
    headingLine2: "the GARDEN,",
    headingLine3: "Pure GOODNESS",
    description: "Experience the vibrant flavors of nature's finest ingredients, carefully crafted to nourish your body and delight your senses.",
    buttonText: "Order Now",
    buttonVariant: "hero",
    imageSizeClass: "h-[26rem] w-[30rem]",
  },
  {
    id: 3,
    themeColor: "#582414",
    bgColor: "#FEF2F2",
    textcolor: "#582414",
    navTextColor: "#582414",
    bgGradient: "#f6f1cc",
    mainImage: smoothi,
    topRightImage: mulberry,
    bottomLeftImage: apple,
    headingLine1: "Crafted with",
    headingLine2: "PASSION,",
    headingLine3: "Served with LOVE",
    description: "Every bite tells a story of quality ingredients and culinary expertise, bringing you the perfect comfort food experience.",
    buttonText: "Explore Menu",
    buttonVariant: "hero",
    imageSizeClass: "h-[27rem] w-[38rem]",
  }, 
  {
    id: 4,
    themeColor: "#593737",
    bgColor: "#F5F3FF",
    textcolor: "#ffffff",
    bgGradient: "#5E4237",
    mainImage: coffeImage,
    topRightImage: coffee,
    bottomLeftImage: coffee,
    headingLine1: "Tradition meets",
    headingLine2: "INNOVATION",
    headingLine3: "and Taste",
    description: "Authentic recipes passed down through generations, reimagined with a modern twist for the discerning food lover.",
    buttonText: "Discover More",
    buttonVariant: "hero",
    imageSizeClass: "h-[27rem] w-[21rem]",
  },
  {
    id: 5,
    themeColor: "#ef82fd",
    bgColor: "#ECFDF5",
    textcolor: "#ffffff",
    bgGradient: "#a55261",
    mainImage: chockelateCake,
    topRightImage: Milk,
    bottomLeftImage: shugar,
    headingLine1: "Fresh from",
    headingLine2: "the GARDEN,",
    headingLine3: "Pure GOODNESS",
    description: "Experience the vibrant flavors of nature's finest ingredients, carefully crafted to nourish your body and delight your senses.",
    buttonText: "Order Now",
    buttonVariant: "hero",
    imageSizeClass: "h-[26rem] w-[30rem]",
  },
  {
    id: 6,
    themeColor: "#2d1313",
    bgColor: "#5E4237",
    textcolor: "#ffffff",
    bgGradient: "#5E4237",
    mainImage: Salad,
    topRightImage: lettuce,
    bottomLeftImage: tomatoes,
    headingLine1: "Fresh from",
    headingLine2: "the GARDEN,",
    headingLine3: "Pure GOODNESS",
    description: "Experience the vibrant flavors of nature's finest ingredients, carefully crafted to nourish your body and delight your senses.",
    buttonText: "Order Now",
    buttonVariant: "hero",
    imageSizeClass: "h-[26rem] w-[30rem]",
  },
  {
    id: 7,
    themeColor: "#a79bac",
    bgColor: "#5E4237",
    textcolor: "#ffffff",
    bgGradient: "#897CA7",
    mainImage: sharjahshake,
    topRightImage: vanilaicecream,
    bottomLeftImage: Milk,
    headingLine1: "Fresh from",
    headingLine2: "the GARDEN,",
    headingLine3: "Pure GOODNESS",
    description: "Experience the vibrant flavors of nature's finest ingredients, carefully crafted to nourish your body and delight your senses.",
    buttonText: "Order Now",
    buttonVariant: "hero",
    imageSizeClass: "h-[27rem] w-[19rem]",
  },
];

export const HeroSlider = ({ onThemeChange }: HeroSliderProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [slideTheme, setSlideTheme] = useState(slides[0]);
  const [dragStart, setDragStart] = useState(0);
  const [dragEnd, setDragEnd] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  
  // Motion values for drag animation
  const dragX = useMotionValue(0);
  const opacity = useTransform(dragX, [-100, 0, 100], [0.3, 1, 0.3]);

  const imageSizeClass = slideTheme.imageSizeClass ?? "w-full max-w-md lg:max-w-lg xl:max-w-xl";
  const imageFitClass = slideTheme.imageFit ?? "object-cover";

  const goToSlide = useCallback((index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setSlideTheme(slides[index]);
    setTimeout(() => setIsAnimating(false), 1200);
  }, [isAnimating]);

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  }, [currentSlide, goToSlide]);

  // Handle drag end for swipe functionality
  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 50; // Minimum distance to trigger slide change
    
    if (Math.abs(info.offset.x) > threshold) {
      if (info.offset.x > 0) {
        // Swiped right - go to previous slide
        prevSlide();
      } else {
        // Swiped left - go to next slide
        nextSlide();
      }
    }
    
    // Reset drag position
    dragX.set(0);
  };

  // Auto-slide every 4 seconds
  useEffect(() => {
    if (!isAnimating) {
      const interval = setInterval(nextSlide, 4000);
      return () => clearInterval(interval);
    }
  }, [nextSlide, isAnimating]);

  // Update theme when slide changes
  useEffect(() => {
    setSlideTheme(slides[currentSlide]);
    onThemeChange(slides[currentSlide].navTextColor || "#ffffff");
  }, [currentSlide, onThemeChange]);

  // Rain drop animation variants for text
  const textContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
    exit: {
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  };

  const rainDropVariants = {
    hidden: {
      opacity: 0,
      y: -50,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 15,
        stiffness: 80,
        duration: 1,
      },
    },
    exit: {
      opacity: 0,
      y: 30,
      transition: {
        duration: 0.4,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.85, rotate: -5 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 70,
        duration: 0.9,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      rotate: 5,
      transition: { duration: 0.4 },
    },
  };

  const decorativeImageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: 0.3,
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.3 }
    }
  };

  // Drag indicator variants
  const dragIndicatorVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.3 }
    }
  };

  return (
    <section 
      ref={sliderRef}
      className="relative w-full min-h-screen overflow-hidden transition-all duration-700 ease-in-out bg-optimized cursor-grab active:cursor-grabbing"
      style={{ 
        backgroundColor: slideTheme.bgColor,
        background: slideTheme.bgGradient 
      }}
    >
      {/* Drag progress indicator */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none"
        style={{ opacity }}
        variants={dragIndicatorVariants}
        initial="hidden"
        animate="visible"
      >
        {/* <div className="flex items-center gap-4 bg-black/20 backdrop-blur-sm px-6 py-3 rounded-full">
          <ChevronLeft className="w-6 h-6 text-white" />
          <span className="text-white text-sm font-medium">Drag to navigate</span>
          <ChevronRight className="w-6 h-6 text-white" />
        </div> */}
      </motion.div>

      {/* Background gradient overlay */}
      <div 
        className="absolute inset-0 opacity-30 transition-all duration-700 ease-in-out"
        style={{
          background: `radial-gradient(circle at 70% 30%, ${slideTheme.themeColor}20 0%, transparent 50%)`,
        }}
      />

      {/* Decorative top-right image with animation */}
      <AnimatePresence mode="wait">
        <motion.img
          key={`top-right-${slideTheme.id}`}
          src={slideTheme.topRightImage}
          alt=""
          variants={decorativeImageVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          loading="lazy"
          decoding="async"
          className="absolute top-[-4.75rem] right-[-3.75rem] w-48 md:w-64 lg:w-80 h-auto z-10 pointer-events-none object-contain gpu-accelerated"
          aria-hidden="true"
        />
      </AnimatePresence>

      {/* Decorative bottom-left image with animation */}
      <AnimatePresence mode="wait">
        <motion.img
          key={`bottom-left-${slideTheme.id}`}
          src={slideTheme.bottomLeftImage}
          alt=""
          variants={decorativeImageVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          loading="lazy"
          decoding="async"
          className="absolute bottom-[0rem] -left-8 w-40 md:w-56 lg:w-72 h-auto z-10 pointer-events-none object-contain gpu-accelerated"
          aria-hidden="true"
        />
      </AnimatePresence>

      {/* Main content with drag functionality */}
      <motion.div
        className="relative z-10"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        dragMomentum={false}
        style={{ x: dragX }}
        whileDrag={{ scale: 0.98 }}
      >
        <div className="container mx-auto px-6 md:px-12 lg:px-20 min-h-screen flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full py-24 lg:py-32">
            {/* Text Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={slideTheme.id}
                variants={textContainerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-6 md:space-y-8"
              >
                {/* Heading with rain drop animation */}
                <div className="space-y-0">
                  <motion.h1
                    variants={rainDropVariants}
                    className="text-hero-heading transition-colors duration-700"
                    style={{ color: slideTheme.textcolor }}
                  >
                    <span className="font-bold text-6xl">{slideTheme.headingLine1}</span>
                  </motion.h1>
                  <motion.h1
                    variants={rainDropVariants}
                    className="text-hero-heading !text-6xl"
                    style={{ color: slideTheme.textcolor }}
                  >
                    {slideTheme.headingLine2}
                  </motion.h1>
                  <motion.h1
                    variants={rainDropVariants}
                    className="text-hero-heading font-bold !text-6xl"
                    style={{ color: slideTheme.textcolor }}
                  >
                    {slideTheme.headingLine3}
                  </motion.h1>
                </div>

                {/* Description */}
                <motion.p
                  variants={rainDropVariants}
                  className="text-hero-subheading"
                  style={{ color: slideTheme.textcolor }}
                >
                  {slideTheme.description}
                </motion.p>

                {/* CTA Button */}
                <motion.div variants={rainDropVariants}>
                  <Button 
                    variant={slideTheme.buttonVariant} 
                    className="group transition-all duration-300 hover:scale-105"
                    style={{ 
                      backgroundColor: slideTheme.themeColor,
                      borderColor: slideTheme.themeColor 
                    }}
                  >
                    <span 
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-colors group-hover:bg-white/30"
                      style={{ backgroundColor: `${slideTheme.themeColor}40` }}
                    >
                      <Leaf className="w-5 h-5" />
                    </span>
                    {slideTheme.buttonText}
                  </Button>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Main Image */}
            <div className="relative flex justify-center lg:justify-end">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slideTheme.id}
                  variants={imageVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="relative"
                >
                  <img
                    src={slideTheme.mainImage}
                    alt="Delicious food"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className={`
                      rounded-3xl transition-all duration-300 hover:shadow-2xl gpu-accelerated
                      ${imageFitClass}
                      ${imageSizeClass}
                    `}
                  />
                  {/* Decorative ring around image */}
                  <div 
                    className="absolute inset-0 rounded-3xl opacity-20 -m-4"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Navigation Arrows */}
      {/* <button
        onClick={prevSlide}
        className="slider-arrow slider-arrow-left transition-all duration-300 hover:scale-110"
        aria-label="Previous slide"
        style={{ 
          backgroundColor: slideTheme.themeColor,
          borderColor: slideTheme.themeColor 
        }}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="slider-arrow slider-arrow-right transition-all duration-300 hover:scale-110"
        aria-label="Next slide"
        style={{ 
          backgroundColor: slideTheme.themeColor,
          borderColor: slideTheme.themeColor 
        }}
      >
        <ChevronRight className="w-6 h-6" />
      </button> */}

      {/* Pagination Dots */}
      <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`slider-dot transition-all duration-300 ${index === currentSlide ? "slider-dot-active" : ""}`}
            aria-label={`Go to slide ${index + 1}`}
            style={{
              backgroundColor: index === currentSlide ? slideTheme.themeColor : `${slideTheme.themeColor}40`,
              borderColor: slideTheme.themeColor
            }}
          />
        ))}
      </div>

      {/* Decorative icons at bottom */}
      <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-10 flex items-center gap-8 opacity-70">
        {[1, 2, 3].map((_, index) => (
          <div 
            key={index}
            className="w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 hover:opacity-100 hover:scale-110"
            style={{ 
              borderColor: slideTheme.themeColor,
              backgroundColor: `${slideTheme.themeColor}15`
            }}
          >
            <svg 
              viewBox="0 0 24 24" 
              className="w-6 h-6 transition-colors duration-300" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5"
              style={{ color: slideTheme.themeColor }}
            >
              {index === 0 && <path d="M12 2v20M2 12h20" />}
              {index === 1 && (
                <>
                  <circle cx="12" cy="12" r="8" />
                  <circle cx="12" cy="12" r="3" />
                </>
              )}
              {index === 2 && <rect x="4" y="4" width="16" height="16" rx="2" />}
            </svg>
          </div>
        ))}
      </div>

      {/* Water splash at bottom with theme overlay */}
      <div className="relative">
        <img
          src={waterSplash}
          alt=""
          className="absolute bottom-0 left-0 right-0 w-full h-32 md:h-40 object-cover z-15 pointer-events-none"
          aria-hidden="true"
        />
        <div 
          className="absolute bottom-0 left-0 right-0 w-full h-32 md:h-40 mix-blend-multiply opacity-30"
        />
      </div>

      {/* Theme transition overlay for smooth background changes */}
      <motion.div
        key={slideTheme.id}
        className="absolute inset-0 pointer-events-none z-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.7 }}
      />
    </section>
  );
};

// import { useState, useEffect, useCallback } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ChevronLeft, ChevronRight, Leaf } from "lucide-react";
// import { Button } from "@/components/ui/button";

// // Import food images for main background
// import foodSandwich from "@/assets/removed_banner_bg/sandwich.webp";
// import smoothi from "@/assets/removed_banner_bg/beattheheatcopy.webp";
// import ceeseChilliCorn from "@/assets/removed_banner_bg/CheeseChilliCornWrap-Social2copy.webp";
// import foodBurger from "@/assets/removed_banner_bg/CheeseChilliCornWrap-Social2copy.png";
// import foodPizza from "@/assets/food-pizza.jpg";
// import coffeImage from "@/assets/removed_banner_bg/HotChocolatecopy.webp";
// import chockelateCake from "@/assets/removed_banner_bg/ChocolateCakecopy.webp";
// // Import decorative elements
// import chiliPeppers from "@/assets/removed_banner_bg/chilly_removedbg.png";
// import tomatoes from "@/assets/removed_banner_bg/tomato_removed_bg.png";
// import waterSplash from "@/assets/templateimages/bannerbottomimg.png";
// import Salad from "@/assets/removed_banner_bg/ArabianSalad2copy.webp";
// import sharjahshake from "@/assets/removed_banner_bg/ArabianCakeShakecopy.webp";

// // Import additional decorative images for each slide
// // import Sandwich from "@/assets/decorative/he";
// // import lemonImage from "@/assets/decorative/lemon.png";
// import lettuce from "@/assets/removed_banner_bg/lettucefive.png";
// import corniamge from "@/assets/removed_banner_bg/cornimage.png";
// import mulberry from "@/assets/removed_banner_bg/mulbberiesremovedbg.png";
// import apple from "@/assets/removed_banner_bg/cherryremovedbg.png";
// import coffee from "@/assets/removed_banner_bg/cofeee.png";
// import shugar from "@/assets/removed_banner_bg/sugarfinal.png";
// import Milk from "@/assets/removed_banner_bg/milk.png";
// import vanilaicecream from "@/assets/removed_banner_bg/vanilatwo.png";



// interface SlideData {
//   id: number;
//   themeColor: string; // Primary theme color
//   textcolor: string; // Text color
//   bgColor: string; // Background color
//     navTextColor?: string; // 👈 ADD THIS
//   bgGradient: string; // Gradient for background
//   mainImage: string; // Main background image
//   topRightImage: string; // Top-right decorative image
//   bottomLeftImage: string; // Bottom-left decorative image
//   headingLine1: string;
//   headingLine2: string;
//   headingLine3: string;
//   description: string;
//   buttonText: string;
//   buttonVariant: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | "hero";
//  imageSizeClass?: string;
//   imageFit?: "object-cover" | "object-contain";
// }
// interface HeroSliderProps {
//   onThemeChange: (color: string) => void;
// }

// const slides: SlideData[] = [
//   {
//     id: 1,
//     themeColor: "#a79bac", // Amber
//     bgColor: "#FFFBEB", // Amber 50
//     textcolor: "#ffffff",
//     bgGradient: "linear-gradient(135deg, #a79bac 0%, #a79bac 50%, #a79bac 100%)",
//     mainImage: foodSandwich,
//     topRightImage: lettuce, // Different image for slide 1
//     bottomLeftImage: corniamge, // Different image for slide 1
//     headingLine1: "Extremes are",
//     headingLine2: "the EASY,",
//     headingLine3: "Strive for BALANCE",
//     description: "Consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.",
//     buttonText: "Buy Now",
//     buttonVariant: "hero"
//   },
//   {
//     id: 2,
//     themeColor: "#037a56", // Emerald
//     bgColor: "#ECFDF5", // Emerald 50
//     textcolor: "#ffffff",
//     bgGradient: "#0A3D2E",
//     mainImage: ceeseChilliCorn,
//     topRightImage: chiliPeppers, // Different image for slide 2
//     bottomLeftImage: tomatoes, // Reusing tomatoes for slide 2
//     headingLine1: "Fresh from",
//     headingLine2: "the GARDEN,",
//     headingLine3: "Pure GOODNESS",
//     description: "Experience the vibrant flavors of nature's finest ingredients, carefully crafted to nourish your body and delight your senses.",
//     buttonText: "Order Now",
//     buttonVariant: "hero",
//     // ✅ VALID Tailwind values
//    imageSizeClass: "h-[26rem] w-[30rem]",
//   // imageFit: "object-contain",
//   },
//   {
//     id: 3,
//     themeColor: "#582414", // Red
//     bgColor: "#FEF2F2", // Red 50
//     textcolor: "#582414",
//     navTextColor: "#582414",
//     // bgGradient: "linear-gradient(135deg, #FEF2F2 0%, #FECACA 50%, #FCA5A5 100%)",
//     bgGradient: "#f6f1cc",
//     mainImage: smoothi,
//     topRightImage: mulberry, // Reusing chili peppers for slide 3
//     bottomLeftImage: apple, // Different image for slide 3
//     headingLine1: "Crafted with",
//     headingLine2: "PASSION,",
//     headingLine3: "Served with LOVE",
//     description: "Every bite tells a story of quality ingredients and culinary expertise, bringing you the perfect comfort food experience.",
//     buttonText: "Explore Menu",
//     buttonVariant: "hero",
//     imageSizeClass: "h-[27rem] w-[38rem]",
    
//   }, 
//   {
//     id: 4,
//     themeColor: "#593737", // Violet
//     bgColor: "#F5F3FF", // Violet 50
//     textcolor: "#ffffff",
//     bgGradient: "#5E4237",
//     mainImage: coffeImage,
//     topRightImage: coffee, // Reusing herbs for slide 4
//     bottomLeftImage: coffee, // Reusing lemon for slide 4
//     headingLine1: "Tradition meets",
//     headingLine2: "INNOVATION",
//     headingLine3: "and Taste",
//     description: "Authentic recipes passed down through generations, reimagined with a modern twist for the discerning food lover.",
//     buttonText: "Discover More",
//     buttonVariant: "hero",
//     imageSizeClass: "h-[27rem] w-[21rem]",

//   },
//  {
//     id: 5,
//     themeColor: "#ef82fd", // Emerald
//     bgColor: "#ECFDF5", // Emerald 50
//     textcolor: "#ffffff",
//     bgGradient: "#a55261",
//     mainImage: chockelateCake,
//     topRightImage: Milk, // Different image for slide 2
//     bottomLeftImage: shugar, // Reusing tomatoes for slide 2
//     headingLine1: "Fresh from",
//     headingLine2: "the GARDEN,",
//     headingLine3: "Pure GOODNESS",
//     description: "Experience the vibrant flavors of nature's finest ingredients, carefully crafted to nourish your body and delight your senses.",
//     buttonText: "Order Now",
//     buttonVariant: "hero",
//     // ✅ VALID Tailwind values
//    imageSizeClass: "h-[26rem] w-[30rem]",
//   // imageFit: "object-contain",
//   },
//  {
//     id: 6,
//     themeColor: "#2d1313", // Emerald
//     bgColor: "#5E4237", // Emerald 50
//     textcolor: "#ffffff",
//     bgGradient: "#5E4237, ",
//     mainImage: Salad,
//     topRightImage: lettuce, // Different image for slide 2
//     bottomLeftImage: tomatoes, // Reusing tomatoes for slide 2
//     headingLine1: "Fresh from",
//     headingLine2: "the GARDEN,",
//     headingLine3: "Pure GOODNESS",
//     description: "Experience the vibrant flavors of nature's finest ingredients, carefully crafted to nourish your body and delight your senses.",
//     buttonText: "Order Now",
//     buttonVariant: "hero",
//     // ✅ VALID Tailwind values
//    imageSizeClass: "h-[26rem] w-[30rem]",
//   // imageFit: "object-contain",
//   },
//    {
//     id: 7,
//     themeColor: "#a79bac", // Emerald
//     bgColor: "#5E4237", // Emerald 50
//     textcolor: "#ffffff",
//     bgGradient: "#897CA7",
//     mainImage: sharjahshake,
//     topRightImage: vanilaicecream, // Different image for slide 2
//     bottomLeftImage: Milk, // Reusing tomatoes for slide 2
//     headingLine1: "Fresh from",
//     headingLine2: "the GARDEN,",
//     headingLine3: "Pure GOODNESS",
//     description: "Experience the vibrant flavors of nature's finest ingredients, carefully crafted to nourish your body and delight your senses.",
//     buttonText: "Order Now",
//     buttonVariant: "hero",
//     // ✅ VALID Tailwind values
//    imageSizeClass: "h-[27rem] w-[19rem]",
//   // imageFit: "object-contain",
//   },
// ];

// // export const HeroSlider = () => {
// export const HeroSlider = ({ onThemeChange }: HeroSliderProps) => {

//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [slideTheme, setSlideTheme] = useState(slides[0]);

//   const imageSizeClass =
//   slideTheme.imageSizeClass ??
//   "w-full max-w-md lg:max-w-lg xl:max-w-xl";

// const imageFitClass =
//   slideTheme.imageFit ?? "object-cover";

//   const goToSlide = useCallback((index: number) => {
//     if (isAnimating) return;
//     setIsAnimating(true);
//     setCurrentSlide(index);
//     setSlideTheme(slides[index]);
//     setTimeout(() => setIsAnimating(false), 1200);
//   }, [isAnimating]);

//   const nextSlide = useCallback(() => {
//     goToSlide((currentSlide + 1) % slides.length);
//   }, [currentSlide, goToSlide]);

//   const prevSlide = useCallback(() => {
//     goToSlide((currentSlide - 1 + slides.length) % slides.length);
//   }, [currentSlide, goToSlide]);

//   // Auto-slide every 4 seconds
//   useEffect(() => {
//     const interval = setInterval(nextSlide, 4000);
//     return () => clearInterval(interval);
//   }, [nextSlide]);

//   // Update theme when slide changes
//   // useEffect(() => {
//   //   setSlideTheme(slides[currentSlide]);
//   // }, [currentSlide]);
//   useEffect(() => {
//   setSlideTheme(slides[currentSlide]);
//   onThemeChange(slides[currentSlide].navTextColor || "#ffffff");
// }, [currentSlide, onThemeChange]);

//   // Rain drop animation variants for text
//   const textContainerVariants = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: 0.15,
//         delayChildren: 0.1,
//       },
//     },
//     exit: {
//       transition: {
//         staggerChildren: 0.05,
//         staggerDirection: -1,
//       },
//     },
//   };

//   const rainDropVariants = {
//     hidden: {
//       opacity: 0,
//       y: -50,
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         type: "spring" as const,
//         damping: 15,
//         stiffness: 80,
//         duration: 1,
//       },
//     },
//     exit: {
//       opacity: 0,
//       y: 30,
//       transition: {
//         duration: 0.4,
//       },
//     },
//   };

//   const imageVariants = {
//     hidden: { opacity: 0, scale: 0.85, rotate: -5 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       rotate: 0,
//       transition: {
//         type: "spring" as const,
//         damping: 20,
//         stiffness: 70,
//         duration: 0.9,
//       },
//     },
//     exit: {
//       opacity: 0,
//       scale: 0.9,
//       rotate: 5,
//       transition: { duration: 0.4 },
//     },
//   };

//   const decorativeImageVariants = {
//     hidden: { opacity: 0, scale: 0.8 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: {
//         duration: 0.6,
//         delay: 0.3,
//       }
//     },
//     exit: {
//       opacity: 0,
//       scale: 0.8,
//       transition: { duration: 0.3 }
//     }
//   };

//   return (
//     <section 
//       className="relative w-full min-h-screen overflow-hidden transition-all duration-700 ease-in-out bg-optimized"
//       style={{ 
//         backgroundColor: slideTheme.bgColor,
//         background: slideTheme.bgGradient 
//       }}
//     >
//       {/* Background gradient overlay */}
//       <div 
//         className="absolute inset-0 opacity-30 transition-all duration-700 ease-in-out"
//         style={{
//           background: `radial-gradient(circle at 70% 30%, ${slideTheme.themeColor}20 0%, transparent 50%)`,
//         }}
//       />

//       {/* Decorative top-right image with animation */}
//       <AnimatePresence mode="wait">
//         <motion.img
//           key={`top-right-${slideTheme.id}`}
//           src={slideTheme.topRightImage}
//           alt=""
//           variants={decorativeImageVariants}
//           initial="hidden"
//           animate="visible"
//           exit="exit"
//           loading="lazy"
//           decoding="async"
//           className="absolute top-[-4.75rem] right-[-3.75rem] w-48 md:w-64 lg:w-80 h-auto z-10 pointer-events-none object-contain gpu-accelerated"
//           aria-hidden="true"
//         />
//       </AnimatePresence>

//       {/* Decorative bottom-left image with animation */}
//       <AnimatePresence mode="wait">
//         <motion.img
//           key={`bottom-left-${slideTheme.id}`}
//           src={slideTheme.bottomLeftImage}
//           alt=""
//           variants={decorativeImageVariants}
//           initial="hidden"
//           animate="visible"
//           exit="exit"
//           loading="lazy"
//           decoding="async"
//           className="absolute bottom-[0rem] -left-8 w-40 md:w-56 lg:w-72 h-auto z-10 pointer-events-none object-contain gpu-accelerated"
//           aria-hidden="true"
//         />
//       </AnimatePresence>

//       {/* Main content */}
//       <div className="relative z-10 container mx-auto px-6 md:px-12 lg:px-20 min-h-screen flex items-center">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full py-24 lg:py-32">
//           {/* Text Content */}
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={slideTheme.id}
//               variants={textContainerVariants}
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//               className="space-y-6 md:space-y-8"
//             >
//               {/* Heading with rain drop animation */}
//               <div className="space-y-0">
//                 <motion.h1
//                   variants={rainDropVariants}
//                   className="text-hero-heading transition-colors duration-700"
//                   style={{ color: slideTheme.textcolor }}
//                 >
//                   <span className="font-bold text-6xl">{slideTheme.headingLine1}</span>
//                 </motion.h1>
//                 <motion.h1
//                   variants={rainDropVariants}
//                   className="text-hero-heading !text-6xl"
//                   style={{ color: slideTheme.textcolor }}

//                 >
//                   {slideTheme.headingLine2}
//                 </motion.h1>
//                 <motion.h1
//                   variants={rainDropVariants}
//                   className="text-hero-heading  font-bold !text-6xl"
//                   style={{ color: slideTheme.textcolor }}

//                 >
//                   {slideTheme.headingLine3}
//                 </motion.h1>
//               </div>

//               {/* Description */}
//               <motion.p
//                 variants={rainDropVariants}
//                 className="text-hero-subheading "
//                 style={{ color: slideTheme.textcolor }}
//               >
//                 {slideTheme.description}
//               </motion.p>

//               {/* CTA Button */}
//               <motion.div variants={rainDropVariants}>
//                 <Button 
//                   variant={slideTheme.buttonVariant} 
//                   className="group transition-all duration-300 hover:scale-105"
//                   style={{ 
//                     backgroundColor: slideTheme.themeColor,
//                     borderColor: slideTheme.themeColor 
//                   }}
//                 >
//                   <span 
//                     className="w-10 h-10 rounded-full flex items-center justify-center transition-colors group-hover:bg-white/30"
//                     style={{ backgroundColor: `${slideTheme.themeColor}40` }}
//                   >
//                     <Leaf className="w-5 h-5" />
//                   </span>
//                   {slideTheme.buttonText}
//                 </Button>
//               </motion.div>
//             </motion.div>
//           </AnimatePresence>

//           {/* Main Image */}
//           <div className="relative flex justify-center lg:justify-end">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={slideTheme.id}
//                 variants={imageVariants}
//                 initial="hidden"
//                 animate="visible"
//                 exit="exit"
//                 className="relative"
//               >
          
// <img
//   src={slideTheme.mainImage}
//   alt="Delicious food"
//   loading="eager"
//   decoding="async"
//   fetchPriority="high"
//   className={`
//     rounded-3xl transition-all duration-300 hover:shadow-2xl gpu-accelerated
//     ${imageFitClass}
//     ${imageSizeClass}
//   `}
// />
//                 {/* Decorative ring around image */}
//                 <div 
//                   className="absolute inset-0 rounded-3xl  opacity-20 -m-4"
//                   // style={{ borderColor: slideTheme.themeColor }}
//                 />
//               </motion.div>
//             </AnimatePresence>
//           </div>
//         </div>
//       </div>

//       {/* Navigation Arrows */}
//       <button
//         onClick={prevSlide}
//         className="slider-arrow slider-arrow-left transition-all duration-300 hover:scale-110"
//         aria-label="Previous slide"
//         style={{ 
//           backgroundColor: slideTheme.themeColor,
//           borderColor: slideTheme.themeColor 
//         }}
//       >
//         <ChevronLeft className="w-6 h-6" />
//       </button>
//       <button
//         onClick={nextSlide}
//         className="slider-arrow slider-arrow-right transition-all duration-300 hover:scale-110"
//         aria-label="Next slide"
//         style={{ 
//           backgroundColor: slideTheme.themeColor,
//           borderColor: slideTheme.themeColor 
//         }}
//       >
//         <ChevronRight className="w-6 h-6" />
//       </button>

//       {/* Pagination Dots */}
//       <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
//         {slides.map((slide, index) => (
//           <button
//             key={index}
//             onClick={() => goToSlide(index)}
//             className={`slider-dot transition-all duration-300 ${index === currentSlide ? "slider-dot-active" : ""}`}
//             aria-label={`Go to slide ${index + 1}`}
//             style={{
//               backgroundColor: index === currentSlide ? slideTheme.themeColor : `${slideTheme.themeColor}40`,
//               borderColor: slideTheme.themeColor
//             }}
//           />
//         ))}
//       </div>

//       {/* Decorative icons at bottom */}
//       <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-10 flex items-center gap-8 opacity-70">
//         {[1, 2, 3].map((_, index) => (
//           <div 
//             key={index}
//             className="w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 hover:opacity-100 hover:scale-110"
//             style={{ 
//               borderColor: slideTheme.themeColor,
//               backgroundColor: `${slideTheme.themeColor}15`
//             }}
//           >
//             <svg 
//               viewBox="0 0 24 24" 
//               className="w-6 h-6 transition-colors duration-300" 
//               fill="none" 
//               stroke="currentColor" 
//               strokeWidth="1.5"
//               style={{ color: slideTheme.themeColor }}
//             >
//               {index === 0 && <path d="M12 2v20M2 12h20" />}
//               {index === 1 && (
//                 <>
//                   <circle cx="12" cy="12" r="8" />
//                   <circle cx="12" cy="12" r="3" />
//                 </>
//               )}
//               {index === 2 && <rect x="4" y="4" width="16" height="16" rx="2" />}
//             </svg>
//           </div>
//         ))}
//       </div>

//       {/* Water splash at bottom with theme overlay */}
//       <div className="relative">
//         <img
//           src={waterSplash}
//           alt=""
//           className="absolute bottom-0 left-0 right-0 w-full h-32 md:h-40 object-cover z-15 pointer-events-none"
//           aria-hidden="true"
//         />
//         <div 
//           className="absolute bottom-0 left-0 right-0 w-full h-32 md:h-40 mix-blend-multiply opacity-30"
//           // style={{ backgroundColor: slideTheme.themeColor }}
//         />
//       </div>

//       {/* Theme transition overlay for smooth background changes */}
//       <motion.div
//         key={slideTheme.id}
//         className="absolute inset-0 pointer-events-none z-5"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 0 }}
//         transition={{ duration: 0.7 }}
//       />
//     </section>
//   );
// };
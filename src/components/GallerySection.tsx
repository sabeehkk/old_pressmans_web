import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Import gallery images
import burgerImg from "@/assets/gallery/imag1.webp";
import pizzaImg from "@/assets/gallery/img2.webp";
import saladImg from "@/assets/gallery/img3.webp";
import sandwichImg from "@/assets/gallery/imag1.webp";
import comboImg from "@/assets//gallery/img2.webp";
import cakeImg from "@/assets/gallery/img3.webp";
import arabianSaladImg from "@/assets/gallery/imag1.webp";
import hotChocolateImg from "@/assets//gallery/img2.webp";
import wrapImg from "@/assets/gallery/img3.webp";

const galleryImages = [
  { id: 1, src: burgerImg, title: "Gourmet Burger", category: "Main Course" },
  { id: 2, src: pizzaImg, title: "Classic Pizza", category: "Italian" },
  { id: 3, src: saladImg, title: "Fresh Salad", category: "Healthy" },
  { id: 4, src: sandwichImg, title: "Pressed Sandwich", category: "Signature" },
  { id: 5, src: comboImg, title: "Combo Special", category: "Value Meal" },
  { id: 6, src: cakeImg, title: "Chocolate Cake", category: "Dessert" },
  { id: 7, src: arabianSaladImg, title: "Arabian Salad", category: "Middle Eastern" },
  { id: 8, src: hotChocolateImg, title: "Hot Chocolate", category: "Beverages" },
  { id: 9, src: wrapImg, title: "Corn Wrap", category: "Wraps" },
];

const featuredImages = galleryImages.slice(0, 3);
const sliderImages = galleryImages.slice(3);

export const GallerySection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const imagesPerSlide = 3;
  const totalSlides = Math.ceil(sliderImages.length / imagesPerSlide);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 444000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, totalSlides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const getCurrentSlideImages = () => {
    const start = currentSlide * imagesPerSlide;
    return sliderImages.slice(start, start + imagesPerSlide);
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-[#582414]  px-12 py-6 bg-accent/20 text-accent-foreground rounded-full text-2xl font-black mb-4">
            Our Gallery
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-4 !text-[#582414]">
            Feast Your Eyes
          </h2>
          <p className="!text-[#582414] text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Explore our collection of freshly prepared dishes, crafted with love and served with care
          </p>
        </motion.div>

        {/* Featured Grid - 3 Images */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8"
        >
          
        </motion.div>

        {/* Slider Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative"
        >
          {/* Slider Container */}
          <div className="relative overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6"
              >
                {getCurrentSlideImages().map((image, index) => (
                  <motion.div
                    key={image.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="relative group cursor-pointer overflow-hidden rounded-xl aspect-[4/3] bg-card image-container"
                    onMouseEnter={() => setHoveredImage(image.id)}
                    onMouseLeave={() => setHoveredImage(null)}
                  >
                    <img
                      src={image.src}
                      alt={image.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 image-smooth-load"
                    />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    
                    {/* Content */}
                    <motion.div
                      initial={false}
                      animate={{
                        y: hoveredImage === image.id ? 0 : 10,
                        opacity: hoveredImage === image.id ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="absolute bottom-0 left-0 right-0 p-4"
                    >
                      <span className="inline-block px-2 py-0.5 bg-accent/90 text-accent-foreground text-xs rounded-full mb-1">
                        {image.category}
                      </span>
                      <h3 className="font-display text-base md:text-lg text-white">
                        {image.title}
                      </h3>
                    </motion.div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-card/90 backdrop-blur-sm text-foreground flex items-center justify-center shadow-elevated hover:bg-card transition-all duration-300 hover:scale-110 z-10"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-card/90 backdrop-blur-sm text-foreground flex items-center justify-center shadow-elevated hover:bg-card transition-all duration-300 hover:scale-110 z-10"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center items-center gap-2 mt-6">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  currentSlide === index
                    ? "w-8 h-2 bg-accent"
                    : "w-2 h-2 bg-muted-foreground/40 hover:bg-muted-foreground/60"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

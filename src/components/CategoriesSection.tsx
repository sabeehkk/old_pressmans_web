import { motion } from 'framer-motion';
import { useRegion } from '@/contexts/RegionContext';
import Bgremovedsandwich from "../assets/background_images/sandwich.png";
import juice from  "../assets/background_images/juice-glass.png"
import sandwith from "../assets/foodCategories/CapreseSandwich.webp"
import wrap from "../assets/foodCategories/wrap.webp"
import pastha from "../assets/foodCategories/PenneCheeseSauceBaconSocial.webp"
import salad from "../assets/foodCategories/Nicoise Salad Mocha 2.webp"
import smoothy from "../assets/background_images/pink_dragon_27_01_26.webp";
import cake from "../assets/foodCategories/NutellaMarshmallow3.webp"
import milkshakecoffe from "../assets/foodCategories/Arabian Cake Shake.webp"
import sides from "../assets/foodCategories/Header 6.webp"
import DecorativeBackground from '../assets/background_images/pattern-5.png';

const categories = [
  {
    id: 1,
    name: 'Sandwiches',
    image: sandwith,
  },
  {
    id: 2,
    name: 'Wraps',
    image: wrap,
  },
  {
    id: 3,
    name: 'Pasta',
    image: pastha,
  },
  {
    id: 4,
    name: 'Salads',
    image: salad,
  },
  {
    id: 5,
    name: 'Smoothies',
    image: smoothy,
  },
  {
    id: 6,
    name: 'Pressed Cakes',
    image: cake,
  },
  {
    id: 7,
    name: 'Fries & Sides',
    image: sides,
  },
  {
    id: 8,
    name: 'Milkshakes & Coffee',
    image: milkshakecoffe,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut' as const,
    },
  },
};

const CategoriesSection = () => {
  const { region } = useRegion();
  const brandColor = region === "india" ? "#8A2735" : "#582414";

  return (
    <section className="relative bg-white py-16 md:py-24 overflow-hidden">
      {/* Decorative sandwich image on left */}
      {/* <div className="absolute left-0 top-0 w-48 md:w-72 h-auto -translate-x-1/4 z-10">
        <img
          src={juice}
          alt="Sandwich decoration"
          className="w-full h-auto object-cover rounded-br-3xl shadow-xl"
        />
      </div> */}

      <div className="container mx-auto px-4">
      <img 
        src={DecorativeBackground} 
        alt="Decorative pattern" 
        className="absolute top-1/4 right-10 h-auto z-0 opacity-10"
        loading="lazy"
        decoding="async"
      />

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="font-display italic text-xl md:text-2xl mb-2 block" style={{ color: brandColor }}>
            Best For You
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-wide mb-6" style={{ color: brandColor }}>
            BEST DELIVERED CATEGORIES
          </h2>
          
          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-2">
            <div className="h-px w-8 bg-gray-300"></div>
            <svg width="24" height="24" viewBox="0 0 24 24" className="text-green-600">
              <path
                fill="currentColor"
                d="M12 2C9.5 2 7.5 4 7.5 6.5c0 1.5.7 2.8 1.8 3.7-.3.4-.5.9-.5 1.4 0 1.2.9 2.2 2.1 2.4-.1.3-.2.6-.2.9 0 1.1.9 2 2 2s2-.9 2-2c0-.3-.1-.6-.2-.9 1.2-.2 2.1-1.2 2.1-2.4 0-.5-.2-1-.5-1.4 1.1-.9 1.8-2.2 1.8-3.7C16.5 4 14.5 2 12 2z"
              />
            </svg>
            <div className="h-px w-8 bg-gray-300"></div>
          </div>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto"
        >
          {categories.map((category) => (
            <motion.div
              key={category.id}
              variants={itemVariants}
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-square shadow-lg group-hover:shadow-xl transition-shadow duration-300 image-container">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 image-smooth-load"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              {/* Category Name */}
              <h3 className="font-display text-center font-bold text-sm md:text-base tracking-wide mb-1" style={{ color: brandColor }}>
                {category.name}
              </h3>
              
              {/* View All Link */}
              <p className="text-center text-gray-500 text-sm group-hover:text-[#582414] transition-colors duration-300 cursor-pointer">
                View All
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom green accent bar */}
      <div className="absolute bottom-0 left-0 right-0 h-2 " />
    </section>
  );
};

export default CategoriesSection;

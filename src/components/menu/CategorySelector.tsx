import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { MenuCategory } from '@/data/menuData';

interface CategorySelectorProps {
  categories: MenuCategory[];
  selectedCategoryId: string;
  onCategoryChange: (categoryId: string) => void;
}

const CategorySelector = ({ categories, selectedCategoryId, onCategoryChange }: CategorySelectorProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <section className="bg-white py-6 md:py-8 shadow-sm">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-6">
          <h3 className="font-display text-lg md:text-xl font-bold text-[#582414]">
            Browse by Category
          </h3>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Left Arrow */}
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-[#582414] text-white rounded-md shadow-lg flex items-center justify-center hover:bg-[#6d2e1a] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* Categories Scroll Container */}
          <div
            ref={scrollRef}
            onScroll={checkScroll}
            className="flex gap-6 md:gap-8 overflow-x-auto scrollbar-hide px-12 py-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onCategoryChange(category.id)}
                className={`flex flex-col items-center flex-shrink-0 group cursor-pointer transition-all duration-300`}
              >
                {/* Circular Image */}
                <div className={`relative w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 transition-all duration-300 ${
                  selectedCategoryId === category.id
                    ? 'border-[#582414] shadow-xl scale-105'
                    : 'border-white shadow-lg group-hover:border-[#582414]/50 group-hover:shadow-xl'
                }`}>
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Active Overlay */}
                  {selectedCategoryId === category.id && (
                    <div className="absolute inset-0 bg-[#582414]/10" />
                  )}
                </div>

                {/* Category Name */}
                <span className={`mt-3 text-sm md:text-base font-semibold text-center transition-colors duration-300 ${
                  selectedCategoryId === category.id
                    ? 'text-[#582414]'
                    : 'text-gray-600 group-hover:text-[#582414]'
                }`}>
                  {category.name}
                </span>

                {/* Active Indicator */}
                {selectedCategoryId === category.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="w-2 h-2 rounded-full bg-[#582414] mt-2"
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Right Arrow */}
          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-[#582414] text-white rounded-md shadow-lg flex items-center justify-center hover:bg-[#6d2e1a] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default CategorySelector;

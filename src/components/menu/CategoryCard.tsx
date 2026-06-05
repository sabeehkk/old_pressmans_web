import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useRegion } from '@/contexts/RegionContext';

interface CategoryCardProps {
  name: string;
  image: string;
  categoryId: string;
  onClick?: () => void;
  index: number;
}

const CategoryCard = ({ name, image, categoryId, onClick, index }: CategoryCardProps) => {
  const navigate = useNavigate();
  const { region } = useRegion();
  const brandColor = region === "india" ? "#134413" : "#582414";

  const handleViewAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/menu/category/${categoryId}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col items-center group cursor-pointer"
      // onClick={onClick}
      onClick={handleViewAll}
    >
      {/* Circular Image Container */}
      <div className="relative mb-4">
        <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-white shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105 image-container">
          <img
            src={image}
            alt={name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 image-smooth-load"
          />
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 rounded-full bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Category Name */}
      <h3 style={{ color: brandColor }} className="font-display text-lg md:text-xl font-bold text-center mb-3 group-hover:opacity-80 transition-colors duration-300">
        {name}
      </h3>

      {/* View All Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleViewAll}
        style={{ backgroundColor: brandColor }}
        className="flex items-center gap-2 text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl hover:opacity-90 transition-all duration-300"
      >
        View All
        <ChevronRight className="w-4 h-4" />
      </motion.button>
    </motion.div>
  );
};

export default CategoryCard;

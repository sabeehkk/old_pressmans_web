import { motion } from 'framer-motion';
import { Flame, Leaf } from 'lucide-react';
import type { MenuItem } from '@/data/menuData';
import { useRegion } from '@/contexts/RegionContext';

interface MenuItemCardProps {
  item: MenuItem;
  index: number;
}

const MenuItemCard = ({ item, index }: MenuItemCardProps) => {
  const { currencySymbol } = useRegion();
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative h-56 md:h-64 overflow-hidden image-container">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 image-smooth-load"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {item.isVeg && (
            <span className="flex items-center gap-1 bg-green-500 text-white text-xs px-2.5 py-1 rounded-full font-medium">
              <Leaf className="w-3 h-3" />
              Veg
            </span>
          )}
          {item.isSpicy && (
            <span className="flex items-center gap-1 bg-red-500 text-white text-xs px-2.5 py-1 rounded-full font-medium">
              <Flame className="w-3 h-3" />
              Spicy
            </span>
          )}
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display text-lg md:text-xl font-bold text-[#582414] mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
          {item.name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {item.description}
        </p>

        {/* Price Tiers */}
        <div className="flex justify-between items-center border-t border-gray-100 pt-4">
          {item.prices.paperboy && (
            <div className="text-center flex-1">
              <span className="text-xs text-gray-500 uppercase tracking-wider block">Paperboy</span>
              <span className="font-bold text-[#582414] text-lg">{currencySymbol} {item.prices.paperboy}</span>
            </div>
          )}
          {item.prices.big && (
            <div className="text-center flex-1 border-x border-gray-100">
              <span className="text-xs text-gray-500 uppercase tracking-wider block">Big</span>
              <span className="font-bold text-[#582414] text-lg">{currencySymbol} {item.prices.big}</span>
            </div>
          )}
          {item.prices.bigger && (
            <div className="text-center flex-1">
              <span className="text-xs text-gray-500 uppercase tracking-wider block">Bigger</span>
              <span className="font-bold text-[#582414] text-lg">{currencySymbol} {item.prices.bigger}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MenuItemCard;

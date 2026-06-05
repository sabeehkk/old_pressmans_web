import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Grid3X3, LayoutGrid } from 'lucide-react';
import { StickyHeader } from '@/components/StickyHeader';
import { PageHeader } from '@/components/PageHeader';
import { Footer } from '@/components/Footer';
import CategoryCard from '@/components/menu/CategoryCard';
import MenuItemCard from '@/components/menu/MenuItemCard';
import { useRegionMenu } from '@/hooks/useRegionMenu';
import { useRegion } from '@/contexts/RegionContext';

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'compact'>('grid');
  const menuCategories = useRegionMenu();
  const { region } = useRegion();
  const brandColor = region === "india" ? "#134413" : "#582414";

  const selectedCategoryData = menuCategories.find(cat => cat.id === selectedCategory);
  console.log(selectedCategory,'here is selected categoryyy')

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[#f8f5f0] to-white">
      <PageHeader variant="dark" />
      <StickyHeader />

      {/* Hero Banner */}
      <section className="relative h-64 md:h-80 bg-gradient-to-r from-[#582414] to-[#7a3a24] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1200')] bg-cover bg-center opacity-20" />
        <div className="container mx-auto px-4 h-full flex flex-col justify-center items-center relative z-10">
          <motion.span
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white/80 font-display italic text-lg md:text-xl mb-2"
          >
            Explore Our
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold text-white tracking-wide text-center"
          >
            DELICIOUS MENU
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 h-1 w-24 bg-white/50 rounded-full"
          />
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            {!selectedCategory ? (
              /* Categories View */
              <motion.div
                key="categories"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
              >
                {/* Section Header */}
                <div className="text-center mb-12">
                  <span style={{ color: brandColor }} className="font-display italic text-lg md:text-xl mb-2 block">
                    What We Offer
                  </span>
                  <h2 style={{ color: brandColor }} className="font-display text-3xl md:text-4xl font-bold tracking-wide mb-4">
                    BROWSE BY CATEGORY
                  </h2>
                  <div className="flex items-center justify-center gap-2">
                    <div className="h-px w-8 bg-gray-300"></div>
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: brandColor }}></div>
                    <div className="h-px w-8 bg-gray-300"></div>
                  </div>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-12 max-w-6xl mx-auto">
                  {menuCategories.map((category, index) => (
                    <CategoryCard
                      key={category.id}
                      name={category.name}
                      image={category.image}
                      categoryId={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      index={index}
                    />
                  ))}
                </div>
              </motion.div>
            ) : (
              /* Category Items View */
              <motion.div
                key="items"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Back Button & Header */}
                <div className="mb-10">
                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ x: -5 }}
                    onClick={() => setSelectedCategory(null)}
                    className="flex items-center gap-2 hover:opacity-70 font-medium mb-6 group"
                    style={{ color: brandColor }}
                  >
                    <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                    Back to Categories
                  </motion.button>

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <span style={{ color: brandColor, opacity: 0.7 }} className="font-display italic text-lg block mb-1">
                        Category
                      </span>
                      <h2 style={{ color: brandColor }} className="font-display text-3xl md:text-4xl font-bold tracking-wide">
                        {selectedCategoryData?.name}
                      </h2>
                    </div>

                    {/* View Toggle */}
                    <div className="flex items-center gap-2 bg-white rounded-full p-1 shadow-md">
                      <button
                        onClick={() => setViewMode('grid')}
                        style={viewMode === 'grid' ? { backgroundColor: brandColor } : {}}
                        className={`p-2 rounded-full transition-colors ${
                          viewMode === 'grid' ? 'text-white' : 'text-gray-500 hover:bg-gray-100'
                        }`}
                      >
                        <LayoutGrid className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => setViewMode('compact')}
                        style={viewMode === 'compact' ? { backgroundColor: brandColor } : {}}
                        className={`p-2 rounded-full transition-colors ${
                          viewMode === 'compact' ? 'text-white' : 'text-gray-500 hover:bg-gray-100'
                        }`}
                      >
                        <Grid3X3 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Items Count */}
                  <p className="text-gray-500 mt-2">
                    {selectedCategoryData?.items.length} items available
                  </p>
                </div>

                {/* Items Grid */}
                <div className={`grid gap-6 md:gap-8 ${
                  viewMode === 'grid' 
                    ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                    : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                }`}>
                  {selectedCategoryData?.items.map((item, index) => (
                    <MenuItemCard key={item.id} item={item} index={index} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Menu;

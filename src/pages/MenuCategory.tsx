import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Grid3X3, LayoutGrid } from 'lucide-react';
import { useState } from 'react';
import { StickyHeader } from '@/components/StickyHeader';
import { PageHeader } from '@/components/PageHeader';
import { Footer } from '@/components/Footer';
import MenuItemCard from '@/components/menu/MenuItemCard';
import CategorySelector from '@/components/menu/CategorySelector';
import { useRegionMenu } from '@/hooks/useRegionMenu';

const MenuCategory = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'compact'>('grid');
  const menuCategories = useRegionMenu();

  const selectedCategory = menuCategories.find(cat => cat.id === categoryId);

  // If category not found, redirect to menu
  if (!selectedCategory) {
    return (
      <main className="relative min-h-screen bg-gradient-to-b from-[#f8f5f0] to-white">
        <PageHeader variant="dark" />
        <StickyHeader />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-[#582414] mb-4">Category not found</h1>
          <button
            onClick={() => navigate('/menu')}
            className="bg-[#582414] text-white px-6 py-2 rounded-full hover:bg-[#6d2e1a] transition-colors"
          >
            Back to Menu
          </button>
        </div>
        <Footer />
      </main>
    );
  }

  const handleCategoryChange = (newCategoryId: string) => {
    navigate(`/menu/category/${newCategoryId}`);
  };

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[#f8f5f0] to-white">
      <PageHeader variant="dark" />
      <StickyHeader />

      {/* Hero Banner */}
      <section className="relative h-48 md:h-64 bg-gradient-to-r from-[#582414] to-[#7a3a24] overflow-hidden">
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
            className="text-3xl md:text-5xl font-display font-bold text-white tracking-wide text-center"
          >
            {selectedCategory.name.toUpperCase()}
          </motion.h1>
        </div>
      </section>

      {/* Category Selector */}
      <CategorySelector
        categories={menuCategories}
        selectedCategoryId={categoryId || ''}
        onCategoryChange={handleCategoryChange}
      />

      {/* Main Content */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          {/* Header with View Toggle */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-gray-500">
                {selectedCategory.items.length} items available
              </p>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2 bg-white rounded-full p-1 shadow-md">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-full transition-colors ${
                  viewMode === 'grid' ? 'bg-[#582414] text-white' : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('compact')}
                className={`p-2 rounded-full transition-colors ${
                  viewMode === 'compact' ? 'bg-[#582414] text-white' : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Items Grid */}
          <motion.div 
            key={categoryId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`grid gap-6 md:gap-8 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
            }`}
          >
            {selectedCategory.items.map((item, index) => (
              <MenuItemCard key={`${item.id}-${index}`} item={item} index={index} />
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default MenuCategory;

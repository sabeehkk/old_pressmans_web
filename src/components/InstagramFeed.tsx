import { motion } from 'framer-motion';
import { Heart, Search, Send, Bookmark, Home, PlusSquare, User, Instagram } from 'lucide-react';
import { useState } from 'react';
import { useRegion } from "@/contexts/RegionContext";

import img1 from '@/assets/foodCategories/Arabian Cake Shake.webp';
import img2 from '@/assets/foodCategories/CapreseSandwich.webp';
import img3 from '@/assets/foodCategories/NutellaMarshmallow3.webp';
import img4 from '@/assets/foodCategories/PenneCheeseSauceBaconSocial.webp';
import img5 from '@/assets/foodCategories/Nicoise Salad Mocha 2.webp';
import img6 from '@/assets/gallery/imag1.webp';
import img7 from '@/assets/gallery/img2.webp';
import img8 from '@/assets/gallery/img3.webp';
import img9 from '@/assets/foodCategories/Header 6.webp';
import img10 from '@/assets/foodCategories/wrap.webp';
import img11 from '@/assets/deal/BombayMixSaladNicoiseTomatoSoup.webp';
import img12 from '@/assets/removed_banner_bg/sandwich.webp';

const allImages = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12];
const phoneGrid = [img1, img2, img3, img4, img5, img6, img7, img8, img9];
const leftImages = [img6, img10, img7];
const rightImages = [img8, img11, img12];

const SideImage = ({ src, index, side }: { src: string; index: number; side: 'left' | 'right' }) => (
  <motion.div
    initial={{ opacity: 0, x: side === 'left' ? -40 : 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.6, delay: 0.15 * index, ease: 'easeOut' }}
    className="relative overflow-hidden rounded-lg group cursor-pointer shadow-md"
  >
    <img
      src={src}
      alt={`Pressman's gallery ${side} ${index + 1}`}
      loading="lazy"
      decoding="async"
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
  </motion.div>
);

const PhoneGridItem = ({ src, index }: { src: string; index: number }) => {
  const [liked, setLiked] = useState(false);
  const [showHeart, setShowHeart] = useState(false);

  const handleDoubleClick = () => {
    setLiked(true);
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 800);
  };

  return (
    <div
      className="relative aspect-square overflow-hidden cursor-pointer group"
      onDoubleClick={handleDoubleClick}
    >
      <img
        src={src}
        alt={`Post ${index + 1}`}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
        <Heart className="w-4 h-4 text-white fill-white" />
      </div>
      {showHeart && (
        <motion.div
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 1.3, opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <Heart className="w-10 h-10 text-white fill-white drop-shadow-lg" />
        </motion.div>
      )}
    </div>
  );
};

const InstagramFeed = () => {
  const { region } = useRegion();
  const brandColor = region === "india" ? "#8A2735" : "#582414";
  return (
    <section className="py-16 md:py-24 bg-[#e8e4df] overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Instagram className="w-7 h-7" style={{ color: brandColor }} />
            <span className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: brandColor, opacity: 0.7 }}>
              {region === "india" ? "@pressmans India Official" : "@pressmans Dubai Official"}
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-3" style={{ color: brandColor }}>
            Follow Us on Instagram
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Get inspired by our latest creations and behind-the-scenes moments
          </p>
        </motion.div>

        {/* Main layout: side images + phone + side images */}
        <div className="flex items-center justify-center gap-3 md:gap-5 lg:gap-8 max-w-6xl mx-auto">
          {/* Left side images - hidden on mobile */}
          <div className="hidden md:flex flex-col gap-3 md:gap-4 w-1/4 flex-shrink-0">
            {leftImages.map((src, i) => (
              <SideImage key={`left-${i}`} src={src} index={i} side="left" />
            ))}
          </div>

          {/* Phone mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative w-[260px] sm:w-[280px] md:w-[300px] lg:w-[320px] flex-shrink-0"
          >
            {/* Phone frame */}
            <div className="bg-black rounded-[2.5rem] p-2 shadow-2xl relative">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-b-2xl z-20" />
              
              {/* Screen */}
              <div className="bg-white rounded-[2rem] overflow-hidden">
                {/* Status bar spacer */}
                <div className="h-8" />
                
                {/* Instagram header */}
                <div className="px-3 pb-2 flex items-center justify-center border-b border-gray-100">
                  <span className="font-['Lobster',cursive] text-xl text-black">Instagram</span>
                </div>

                {/* Profile row */}
                <div className="flex items-center gap-2 px-3 py-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                    <div className="w-full h-full rounded-full bg-white p-[1px]">
                      <img src={img1} alt="avatar" className="w-full h-full rounded-full object-cover" />
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-black">pressmans</span>
                  <span className="text-blue-500 text-[10px]">✓</span>
                </div>

                {/* 3x3 grid */}
                <div className="grid grid-cols-3 gap-[1px] bg-gray-100">
                  {phoneGrid.map((src, i) => (
                    <PhoneGridItem key={i} src={src} index={i} />
                  ))}
                </div>

                {/* Action bar */}
                <div className="flex items-center gap-3 px-3 py-2.5 border-t border-gray-100">
                  <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                  <Search className="w-5 h-5 text-black/70" />
                  <Send className="w-5 h-5 text-black/70" />
                  <div className="ml-auto">
                    <Bookmark className="w-5 h-5 text-black/70" />
                  </div>
                </div>

                {/* Bottom nav */}
                <div className="flex items-center justify-around px-4 py-2 border-t border-gray-100">
                  <Home className="w-5 h-5 text-black" />
                  <Search className="w-5 h-5 text-black/50" />
                  <PlusSquare className="w-5 h-5 text-black/50" />
                  <Bookmark className="w-5 h-5 text-black/50" />
                  <User className="w-5 h-5 text-black/50" />
                </div>

                {/* Home indicator */}
                <div className="flex justify-center pb-2 pt-1">
                  <div className="w-28 h-1 bg-black/20 rounded-full" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right side images - hidden on mobile */}
          <div className="hidden md:flex flex-col gap-3 md:gap-4 w-1/4 flex-shrink-0">
            {rightImages.map((src, i) => (
              <SideImage key={`right-${i}`} src={src} index={i} side="right" />
            ))}
          </div>
        </div>

        {/* Mobile: horizontal scroll below phone */}
        <div className="md:hidden mt-6 -mx-4 px-4 overflow-x-auto scrollbar-hide">
          <div className="flex gap-2 w-max">
            {allImages.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="w-28 h-28 rounded-lg overflow-hidden flex-shrink-0 shadow-md"
              >
                <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href="https://www.instagram.com/pressmansme"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white px-8 py-3.5 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            style={{ background: `linear-gradient(to right, ${brandColor}, ${region === "india" ? "#a83245" : "#8B4513"})` }}
          >
            <Instagram className="w-5 h-5" />
            {region === "india" ? "Follow @pressmans India" : "Follow @pressmans Dubai"}
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default InstagramFeed;

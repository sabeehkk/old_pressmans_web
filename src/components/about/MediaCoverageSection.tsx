import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Newspaper, ExternalLink } from "lucide-react";

interface MediaItem {
  id: number;
  title: string;
  source: string;
  date: string;
  image: string;
  description: string;
}

const mediaItems: MediaItem[] = [
  {
    id: 1,
    title: "Dubai's Newest Sandwich Sensation",
    source: "Gulf News",
    date: "November 2023",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&h=400&fit=crop",
    description: "Pressman's has launched their first restaurant in Cluster E of Jumeirah Lakes Towers. Over 350 sandwiches were sold within the first two hours of the launch.",
  },
  {
    id: 2,
    title: "Fresh Sandwiches in JLT",
    source: "Khaleej Times",
    date: "December 2023",
    image: "https://images.unsplash.com/photo-1586339949916-3e9457bef6d3?w=600&h=400&fit=crop",
    description: "New sandwich specialist Pressman's is now open in Cluster E, Jumeirah Lakes Towers, serving a huge range of hot, pressed sandwiches plus soups, salads, juices and smoothies.",
  },
  {
    id: 3,
    title: "The Art of the Perfect Sandwich",
    source: "Time Out Dubai",
    date: "January 2024",
    image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=600&h=400&fit=crop",
    description: "Chef Dinno Santi S. Acerbo leads the kitchen with a menu that features fresh, seasonal ingredients crafted into delicious pressed sandwiches.",
  },
  {
    id: 4,
    title: "Pressman's: A Taste of Tradition",
    source: "Emirates Woman",
    date: "February 2024",
    image: "https://images.unsplash.com/photo-1557992260-ec58e38d363c?w=600&h=400&fit=crop",
    description: "Experience the authentic taste of freshly pressed sandwiches that bring together tradition and innovation in every bite.",
  },
  {
    id: 5,
    title: "Best New Cafes in Dubai",
    source: "What's On Dubai",
    date: "March 2024",
    image: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=600&h=400&fit=crop",
    description: "Pressman's makes the list of must-visit new cafes in Dubai, praised for its unique concept and quality ingredients.",
  },
  {
    id: 6,
    title: "International Sandwich Day Celebration",
    source: "Arabian Business",
    date: "November 2023",
    image: "https://images.unsplash.com/photo-1503428593586-e225b39bddfe?w=600&h=400&fit=crop",
    description: "The launch took place on 3 November being The International Sandwich Day. Residents and corporates from around JLT had popped in to grab fresh hot sandwiches.",
  },
];

const MediaCoverageSection = () => {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-primary/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-flex items-center gap-2 text-accent font-semibold tracking-widest uppercase text-sm mb-4"
          >
            <Newspaper className="w-4 h-4" />
            Our Media
          </motion.span>

          <motion.h2
            variants={fadeInUp}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4"
          >
            Media Coverage
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="text-primary/70 text-lg max-w-2xl mx-auto"
          >
            Discover what the press is saying about Pressman's and our journey to
            bring authentic sandwich experiences to the world.
          </motion.p>
        </motion.div>

        {/* Media Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {mediaItems.map((item, index) => (
            <motion.div
              key={item.id}
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedMedia(item)}
              className="group cursor-pointer"
            >
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-primary/10">
                {/* Image Container */}
                <div className="relative h-48 md:h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

                  {/* Newspaper Icon Badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
                  >
                    <Newspaper className="w-5 h-5 text-primary" />
                  </motion.div>

                  {/* View Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <ExternalLink className="w-4 h-4 text-primary" />
                      <span className="text-primary font-medium text-sm">View Article</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 md:p-6">
                  <div className="flex items-center gap-2 text-xs text-primary/60 mb-3">
                    <span className="px-2 py-1 bg-accent/10 text-accent rounded-full font-medium">
                      {item.source}
                    </span>
                    <span>•</span>
                    <span>{item.date}</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors duration-300 line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="text-primary/70 text-sm leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Accent Line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-accent/50 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Modal/Lightbox */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedMedia(null)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-primary/90 backdrop-blur-md" />

            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedMedia(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors duration-300"
              >
                <X className="w-5 h-5 text-primary" />
              </button>

              <div className="grid md:grid-cols-2">
                {/* Image */}
                <div className="relative h-64 md:h-full min-h-[300px]">
                  <img
                    src={selectedMedia.image}
                    alt={selectedMedia.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent md:bg-gradient-to-r" />
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-accent/10 text-accent rounded-full font-medium text-sm">
                      {selectedMedia.source}
                    </span>
                    <span className="text-primary/60 text-sm">{selectedMedia.date}</span>
                  </div>

                  <h3 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4">
                    {selectedMedia.title}
                  </h3>

                  <p className="text-primary/70 text-base leading-relaxed mb-6">
                    {selectedMedia.description}
                  </p>

                  <div className="flex items-center gap-3 pt-4 border-t border-primary/10">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Newspaper className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-primary">Featured in {selectedMedia.source}</p>
                      <p className="text-xs text-primary/60">Press Coverage</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default MediaCoverageSection;

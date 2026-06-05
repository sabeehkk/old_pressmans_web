import { motion, AnimatePresence } from 'framer-motion';
import { Play, Check, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import PresmanVideo from "../assets/deal/Pressman_s__1__DmJBQXmG3.mp4"
import { useRegion } from "@/contexts/RegionContext";

const breadFeatures = [
  "We bake our signature breads in-house daily.",
  "Our breads are without any added preservatives or artificial conditioners.",
  "Our breads DO NOT contain butter, dairy or egg.",
  "Our breads come in 4 flavors viz. Multi Cereal, Whole Wheat, Omega and Country White.",
  "Our sandwiches are light on stomach and crunchy on the outside."
];

// Sample video URL - replace with actual video

const VIDEO_URL = PresmanVideo;

const VideoSection = () => {
  const { region } = useRegion();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const titleColor = region  === "india" ? "#134413" : "#582414";
  const accentColor = region === "india" ? "#8A2735" : "#F5E400";
              
  // Disable body scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  return (
    <>
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-amber-50 via-white to-orange-50 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content Side - Now on the LEFT */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="order-1" // Changed from order-2 lg:order-1 to order-1
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
                className="inline-block text-primary font-medium text-sm md:text-base tracking-wide mb-4"
              >
                At Pressman's
              </motion.span>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight transition-colors duration-500"
                style={{ color: titleColor }}
              >
                IT'S ALL ABOUT{' '}
                <span className="transition-colors duration-500" style={{ color: accentColor }}>THE BREAD</span>
              </motion.h2>

              <div className="space-y-4 mb-10">
                {breadFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }} // Changed x direction from 20 to -20
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center mt-0.5 group-hover:bg-accent/40 transition-colors">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <p className="text-gray-700 text-base md:text-lg leading-relaxed group-hover:text-primary transition-colors">
                      {feature}
                    </p>
                  </motion.div>
                ))}
              </div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 hover:opacity-90 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                style={{ backgroundColor: region === "india" ? "#134413" : "#582414" }}
              >
                Read More
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.button>
            </motion.div>

            {/* Video Side - Now on the RIGHT */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="order-2" // Changed from order-1 lg:order-2 to order-2
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group image-container">
                {/* Video Thumbnail */}
                <div className="aspect-video bg-gradient-to-br from-primary/90 to-primary relative">
                  <img
                    src="https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Fresh baked bread"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700 image-smooth-load"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent" />
                  
                  {/* Play Button */}
                  <motion.button
                    onClick={() => setIsModalOpen(true)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/95 shadow-xl flex items-center justify-center group/btn cursor-pointer"
                  >
                    <div className="absolute inset-0 rounded-full bg-accent/20 animate-ping" />
                    <Play className="w-8 h-8 md:w-10 md:h-10 text-primary fill-primary ml-1 group-hover/btn:scale-110 transition-transform" />
                  </motion.button>
                </div>
                
                {/* Floating Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="absolute -bottom-4 -right-4 md:bottom-6 md:right-6 bg-white rounded-2xl p-4 shadow-xl border border-accent/20"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                      <span className="text-2xl">🍞</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-primary">Fresh Daily</p>
                      <p className="text-xs text-muted-foreground">Baked In-House</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Video Modal/Lightbox */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          >
            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.1 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 md:top-8 md:right-8 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <X className="w-6 h-6 text-white" />
            </motion.button>

            {/* Video Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.4, type: "spring", damping: 25 }}
              className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={VIDEO_URL}
                title="Pressman's Video"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>

            {/* Caption */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.2 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 text-sm md:text-base"
            >
              Press <kbd className="px-2 py-1 bg-white/10 rounded mx-1">ESC</kbd> or click outside to close
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VideoSection;

// import { motion, AnimatePresence } from 'framer-motion';
// import { Play, Check, X } from 'lucide-react';
// import { useState, useEffect } from 'react';

// const breadFeatures = [
//   "We bake our signature breads in-house daily.",
//   "Our breads are without any added preservatives or artificial conditioners.",
//   "Our breads DO NOT contain butter, dairy or egg.",
//   "Our breads come in 4 flavors viz. Multi Cereal, Whole Wheat, Omega and Country White.",
//   "Our sandwiches are light on stomach and crunchy on the outside."
// ];

// // Sample video URL - replace with actual video
// const VIDEO_URL = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1";

// const VideoSection = () => {
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   // Disable body scroll when modal is open
//   useEffect(() => {
//     if (isModalOpen) {
//       document.body.style.overflow = 'hidden';
//     } else {
//       document.body.style.overflow = 'unset';
//     }
//     return () => {
//       document.body.style.overflow = 'unset';
//     };
//   }, [isModalOpen]);

//   return (
//     <>
//       <section className="relative py-16 md:py-24 bg-gradient-to-br from-amber-50 via-white to-orange-50 overflow-hidden">
//         {/* Decorative elements */}
//         <div className="absolute top-0 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
//         <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        
//         <div className="container mx-auto px-4 relative z-10">
//           <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
//             {/* Video Side */}
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//               className="relative order-2 lg:order-1"
//             >
//               <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
//                 {/* Video Thumbnail */}
//                 <div className="aspect-video bg-gradient-to-br from-primary/90 to-primary relative">
//                   <img
//                     src="https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=800"
//                     alt="Fresh baked bread"
//                     className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
//                   />
                  
//                   {/* Overlay */}
//                   <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent" />
                  
//                   {/* Play Button */}
//                   <motion.button
//                     onClick={() => setIsModalOpen(true)}
//                     whileHover={{ scale: 1.1 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/95 shadow-xl flex items-center justify-center group/btn cursor-pointer"
//                   >
//                     <div className="absolute inset-0 rounded-full bg-accent/20 animate-ping" />
//                     <Play className="w-8 h-8 md:w-10 md:h-10 text-primary fill-primary ml-1 group-hover/btn:scale-110 transition-transform" />
//                   </motion.button>
//                 </div>
                
//                 {/* Floating Badge */}
//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.3, duration: 0.5 }}
//                   viewport={{ once: true }}
//                   className="absolute -bottom-4 -right-4 md:bottom-6 md:right-6 bg-white rounded-2xl p-4 shadow-xl border border-accent/20"
//                 >
//                   <div className="flex items-center gap-3">
//                     <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
//                       <span className="text-2xl">🍞</span>
//                     </div>
//                     <div>
//                       <p className="text-sm font-medium text-primary">Fresh Daily</p>
//                       <p className="text-xs text-muted-foreground">Baked In-House</p>
//                     </div>
//                   </div>
//                 </motion.div>
//               </div>
//             </motion.div>

//             {/* Content Side */}
//             <motion.div
//               initial={{ opacity: 0, x: 50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//               className="order-1 lg:order-2"
//             >
//               <motion.span
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.1 }}
//                 viewport={{ once: true }}
//                 className="inline-block text-primary font-medium text-sm md:text-base tracking-wide mb-4"
//               >
//                 At Pressman's
//               </motion.span>
              
//               <motion.h2
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.2 }}
//                 viewport={{ once: true }}
//                 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-8 leading-tight"
//               >
//                 IT'S ALL ABOUT{' '}
//                 <span className="text-accent">THE BREAD</span>
//               </motion.h2>

//               <div className="space-y-4 mb-10">
//                 {breadFeatures.map((feature, index) => (
//                   <motion.div
//                     key={index}
//                     initial={{ opacity: 0, x: 20 }}
//                     whileInView={{ opacity: 1, x: 0 }}
//                     transition={{ delay: 0.3 + index * 0.1 }}
//                     viewport={{ once: true }}
//                     className="flex items-start gap-4 group"
//                   >
//                     <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center mt-0.5 group-hover:bg-accent/40 transition-colors">
//                       <Check className="w-4 h-4 text-primary" />
//                     </div>
//                     <p className="text-gray-700 text-base md:text-lg leading-relaxed group-hover:text-primary transition-colors">
//                       {feature}
//                     </p>
//                   </motion.div>
//                 ))}
//               </div>

//               <motion.button
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.8 }}
//                 viewport={{ once: true }}
//                 whileHover={{ scale: 1.05, y: -2 }}
//                 whileTap={{ scale: 0.98 }}
//                 className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-primary font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
//               >
//                 Read More
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                 </svg>
//               </motion.button>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* Video Modal/Lightbox */}
//       <AnimatePresence>
//         {isModalOpen && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.3 }}
//             className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
//             onClick={() => setIsModalOpen(false)}
//           >
//             {/* Close Button */}
//             <motion.button
//               initial={{ opacity: 0, scale: 0.8 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0, scale: 0.8 }}
//               transition={{ delay: 0.1 }}
//               onClick={() => setIsModalOpen(false)}
//               className="absolute top-4 right-4 md:top-8 md:right-8 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer z-10"
//             >
//               <X className="w-6 h-6 text-white" />
//             </motion.button>

//             {/* Video Container */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9, y: 20 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.9, y: 20 }}
//               transition={{ duration: 0.4, type: "spring", damping: 25 }}
//               className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-2xl"
//               onClick={(e) => e.stopPropagation()}
//             >
//               <iframe
//                 src={VIDEO_URL}
//                 title="Pressman's Video"
//                 className="w-full h-full"
//                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                 allowFullScreen
//               />
//             </motion.div>

//             {/* Caption */}
//             <motion.p
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: 20 }}
//               transition={{ delay: 0.2 }}
//               className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 text-sm md:text-base"
//             >
//               Press <kbd className="px-2 py-1 bg-white/10 rounded mx-1">ESC</kbd> or click outside to close
//             </motion.p>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default VideoSection;

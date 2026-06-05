 import { motion } from "framer-motion";
 import { Check } from "lucide-react";
 import sandwichImage from "@/assets/foodCategories/sandwich/CapreseSandwich.jpg";
 
 const points = [
   "Quick-to-market, replicable & scalable business suitable for all developed and developing take out and cafe markets.",
   "Modern & convenient dining concept in one of the world's most fascinating and fast developing areas – the Middle East.",
   "Unique, one-of-a-kind dining experience with high quality, eco-friendly, healthy yet convenient & delicious cuisine.",
   "Comprehensive training and operational support from day one to ensure your success.",
   "Access to our proprietary recipes and premium quality ingredients supply chain.",
 ];
 
 export const FranchisingPoints = () => {
   return (
     <section className="py-20 bg-background">
       <div className="container mx-auto px-4">
         <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
           {/* Image Side */}
           <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.7 }}
             className="relative order-2 lg:order-1"
           >
              <div className="relative rounded-3xl overflow-hidden shadow-elevated image-container">
                <img
                  src={sandwichImage}
                  alt="Delicious Pressman's sandwich"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[400px] lg:h-[500px] object-cover image-smooth-load"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              </div>
             {/* Floating Badge */}
             <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: 0.3 }}
               className="absolute -bottom-6 -right-6 md:bottom-8 md:right-8 bg-card p-4 md:p-6 rounded-2xl shadow-elevated"
             >
               <div className="text-center">
                 <div className="text-3xl md:text-4xl font-display font-bold text-primary">
                   Since
                 </div>
                 <div className="text-2xl md:text-3xl font-display font-bold text-foreground">
                   1920
                 </div>
               </div>
             </motion.div>
           </motion.div>
 
           {/* Content Side */}
           <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.7 }}
             className="order-1 lg:order-2"
           >
             <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-8">
               Franchising <span className="text-primary italic">Points</span>
             </h2>
 
             <div className="space-y-5">
               {points.map((point, index) => (
                 <motion.div
                   key={index}
                   initial={{ opacity: 0, x: 20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.5, delay: index * 0.1 }}
                   className="flex gap-4 items-start"
                 >
                   <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                     <Check className="w-4 h-4 text-primary" />
                   </div>
                   <p className="text-muted-foreground leading-relaxed">
                     {point}
                   </p>
                 </motion.div>
               ))}
             </div>
           </motion.div>
         </div>
       </div>
     </section>
   );
 };
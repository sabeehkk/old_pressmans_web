 import { motion } from "framer-motion";
 import { Quote, Star } from "lucide-react";
 
 const testimonials = [
   {
     name: "Ahmed Al-Rashid",
     location: "Dubai, UAE",
     image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
     quote:
       "Partnering with Pressman's was the best business decision I ever made. The support team is incredible, and the brand recognition made my opening day a huge success.",
     rating: 5,
     since: "Franchise Owner since 2021",
   },
   {
     name: "Sarah Mitchell",
     location: "Abu Dhabi, UAE",
     image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
     quote:
       "The training program was comprehensive and set me up for success from day one. I'm now running two successful locations!",
     rating: 5,
     since: "Franchise Owner since 2019",
   },
   {
     name: "Mohammed Hassan",
     location: "Sharjah, UAE",
     image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
     quote:
       "The ROI exceeded my expectations. Pressman's proven business model and quality products make franchising a rewarding experience.",
     rating: 5,
     since: "Franchise Owner since 2020",
   },
 ];
 
 export const FranchiseTestimonials = () => {
   return (
     <section className="py-20 bg-muted/30">
       <div className="container mx-auto px-4">
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-center mb-14"
         >
           <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
             Success <span className="text-primary italic">Stories</span>
           </h2>
           <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
             Hear from our franchise partners about their journey with Pressman's
           </p>
         </motion.div>
 
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {testimonials.map((testimonial, index) => (
             <motion.div
               key={testimonial.name}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: index * 0.15 }}
               className="bg-card p-8 rounded-2xl shadow-soft relative"
             >
               {/* Quote Icon */}
               <div className="absolute top-6 right-6 text-primary/10">
                 <Quote className="w-12 h-12" />
               </div>
 
               {/* Rating */}
               <div className="flex gap-1 mb-4">
                 {Array.from({ length: testimonial.rating }).map((_, i) => (
                   <Star
                     key={i}
                     className="w-5 h-5 fill-accent text-accent"
                   />
                 ))}
               </div>
 
               {/* Quote */}
               <p className="text-foreground/80 leading-relaxed mb-6 italic">
                 "{testimonial.quote}"
               </p>
 
               {/* Author */}
               <div className="flex items-center gap-4">
                 <img
                   src={testimonial.image}
                   alt={testimonial.name}
                   className="w-14 h-14 rounded-full object-cover"
                 />
                 <div>
                   <h4 className="font-semibold text-foreground">
                     {testimonial.name}
                   </h4>
                   <p className="text-sm text-muted-foreground">
                     {testimonial.location}
                   </p>
                   <p className="text-xs text-primary mt-0.5">
                     {testimonial.since}
                   </p>
                 </div>
               </div>
             </motion.div>
           ))}
         </div>
       </div>
     </section>
   );
 };
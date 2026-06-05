 import { motion } from "framer-motion";
 import { Star, CreditCard, HeadphonesIcon, TrendingUp, Users, ShieldCheck } from "lucide-react";
 
 const benefits = [
   {
     icon: Star,
     title: "Well Rated",
     description:
       "Pressman's is often well-rated as a top franchise to own in Dubai and across the Middle East.",
   },
   {
     icon: CreditCard,
     title: "Low Opening Cost",
     description:
       "Compared to other fast-food franchises, Pressman's franchise costs are on the lower side.",
   },
   {
     icon: HeadphonesIcon,
     title: "Business Assistance",
     description:
       "We provide comprehensive business assistance to ensure smooth workflow and operations.",
   },
   {
     icon: TrendingUp,
     title: "High ROI",
     description:
       "Our proven business model ensures high return on investment within the first year.",
   },
   {
     icon: Users,
     title: "Training & Support",
     description:
       "Complete training programs for you and your staff with ongoing operational support.",
   },
   {
     icon: ShieldCheck,
     title: "Proven Model",
     description:
       "A century-old recipe for success with a tried and tested franchise business model.",
   },
 ];
 
 const containerVariants = {
   hidden: { opacity: 0 },
   visible: {
     opacity: 1,
     transition: {
       staggerChildren: 0.1,
     },
   },
 };
 
 const itemVariants = {
   hidden: { opacity: 0, y: 30 },
   visible: {
     opacity: 1,
     y: 0,
     transition: { duration: 0.5 },
   },
 };
 
 export const FranchiseBenefits = () => {
   return (
     <section className="py-20 bg-primary text-primary-foreground">
       <div className="container mx-auto px-4">
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-center mb-14"
         >
           <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
             Why Partner With Us?
           </h2>
           <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
             Discover the advantages of joining the Pressman's franchise family
           </p>
         </motion.div>
 
         <motion.div
           variants={containerVariants}
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
         >
           {benefits.map((benefit, index) => (
             <motion.div
               key={benefit.title}
               variants={itemVariants}
               className="group p-6 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all duration-300"
             >
               <div className="w-14 h-14 rounded-xl bg-primary-foreground/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                 <benefit.icon className="w-7 h-7" />
               </div>
               <h3 className="font-display text-xl font-semibold mb-3">
                 {benefit.title}
               </h3>
               <p className="text-primary-foreground/70 leading-relaxed">
                 {benefit.description}
               </p>
             </motion.div>
           ))}
         </motion.div>
       </div>
     </section>
   );
 };
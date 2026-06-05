 import { motion } from "framer-motion";
 import { Button } from "@/components/ui/button";
 import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
 
 export const FranchisingHero = () => {
   return (
     <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/30">
          <PageHeader variant="light" />
    
       {/* Background Pattern */}
       <div className="absolute inset-0 opacity-5 ">
         <div className="absolute inset-0" style={{
           backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
         }} />
       </div>
 
       <div className="container mx-auto px- py-20 relative z-10">
         <div className="max-w-4xl mx-auto text-center mt-[2rem]">
           <motion.span
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5 }}
             className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6"
           >
             Join the Pressman's Family
           </motion.span>
 
           <motion.h1
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.1 }}
             className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight"
           >
             Own a <span className="text-primary italic">Pressman's</span>{" "}
             Franchise
           </motion.h1>
 
           <motion.p
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
           >
             Partner with a legacy brand since 1920. Join our growing network of
             successful franchise owners and bring the authentic Pressman's
             experience to your community.
           </motion.p>
 
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.3 }}
             className="flex flex-col sm:flex-row gap-4 justify-center"
           >
             <Button
               size="xl"
               className="group"
               onClick={() => {
                 document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth" });
               }}
             >
               Start Your Journey
               <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
             </Button>
             {/* <Button size="xl" variant="outline">
               Download Brochure
             </Button> */}
           </motion.div>
 
           {/* Stats */}
           <motion.div
             initial={{ opacity: 0, y: 40 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.7, delay: 0.5 }}
             className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-10 border-t border-border/50"
           >
             {[
               { value: "100+", label: "Years Legacy" },
               { value: "50+", label: "Franchise Outlets" },
               { value: "95%", label: "Success Rate" },
               { value: "24/7", label: "Support" },
             ].map((stat, index) => (
               <motion.div
                 key={stat.label}
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                 className="text-center"
               >
                 <div className="text-3xl md:text-4xl font-display font-bold text-primary">
                   {stat.value}
                 </div>
                 <div className="text-sm text-muted-foreground mt-1">
                   {stat.label}
                 </div>
               </motion.div>
             ))}
           </motion.div>
         </div>
       </div>
     </section>
   );
 };
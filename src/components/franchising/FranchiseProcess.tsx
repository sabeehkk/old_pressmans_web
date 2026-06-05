 import { motion } from "framer-motion";
 import { FileText, Search, Handshake, Wrench, Rocket } from "lucide-react";
 
 const steps = [
   {
     icon: FileText,
     step: "01",
     title: "Submit Application",
     description: "Fill out our franchise inquiry form with your details and investment preferences.",
   },
   {
     icon: Search,
     step: "02",
     title: "Review & Discovery",
     description: "Our team reviews your application and schedules a discovery call to discuss opportunities.",
   },
   {
     icon: Handshake,
     step: "03",
     title: "Agreement & Training",
     description: "Sign the franchise agreement and complete our comprehensive training program.",
   },
   {
     icon: Wrench,
     step: "04",
     title: "Setup & Launch Prep",
     description: "We help you set up your location with our proven layouts and operational systems.",
   },
   {
     icon: Rocket,
     step: "05",
     title: "Grand Opening",
     description: "Launch your Pressman's franchise with our full marketing and operational support.",
   },
 ];
 
 export const FranchiseProcess = () => {
   return (
     <section className="py-20 bg-secondary/30">
       <div className="container mx-auto px-4">
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-center mb-16"
         >
           <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
             Your Journey to <span className="text-primary italic">Ownership</span>
           </h2>
           <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
             A simple, streamlined process to get you started on your franchise journey
           </p>
         </motion.div>
 
         <div className="relative">
           {/* Connection Line - Desktop */}
           <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />
 
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
             {steps.map((step, index) => (
               <motion.div
                 key={step.step}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: index * 0.15 }}
                 className="relative"
               >
                 <div className="bg-card p-6 rounded-2xl shadow-soft text-center relative z-10 h-full flex flex-col">
                   {/* Step Number */}
                   <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                     {step.step}
                   </div>
 
                   {/* Icon */}
                   <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4 mt-4">
                     <step.icon className="w-8 h-8 text-primary" />
                   </div>
 
                   <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                     {step.title}
                   </h3>
 
                   <p className="text-sm text-muted-foreground flex-grow">
                     {step.description}
                   </p>
                 </div>
               </motion.div>
             ))}
           </div>
         </div>
       </div>
     </section>
   );
 };
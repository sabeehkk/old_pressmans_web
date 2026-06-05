 import { useState } from "react";
 import { motion } from "framer-motion";
 import { useForm } from "react-hook-form";
 import { zodResolver } from "@hookform/resolvers/zod";
 import * as z from "zod";
 import { Button } from "@/components/ui/button";
 import { Input } from "@/components/ui/input";
 import { Textarea } from "@/components/ui/textarea";
 import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
 } from "@/components/ui/select";
 import {
   Form,
   FormControl,
   FormField,
   FormItem,
   FormLabel,
   FormMessage,
 } from "@/components/ui/form";
 import { useToast } from "@/hooks/use-toast";
 import { Send, Loader2 } from "lucide-react";
 
 const formSchema = z.object({
   fullName: z
     .string()
     .min(2, "Name must be at least 2 characters")
     .max(100, "Name must be less than 100 characters"),
   email: z
     .string()
     .email("Please enter a valid email address")
     .max(255, "Email must be less than 255 characters"),
   phone: z
     .string()
     .min(10, "Phone number must be at least 10 digits")
     .max(20, "Phone number must be less than 20 digits")
     .regex(/^[+]?[\d\s-()]+$/, "Please enter a valid phone number"),
   location: z
     .string()
     .min(2, "Location must be at least 2 characters")
     .max(200, "Location must be less than 200 characters"),
   investmentRange: z.string().min(1, "Please select an investment range"),
   message: z
     .string()
     .max(1000, "Message must be less than 1000 characters")
     .optional(),
 });
 
 type FormData = z.infer<typeof formSchema>;
 
 const investmentRanges = [
   "Under $50,000",
   "$50,000 - $100,000",
   "$100,000 - $250,000",
   "$250,000 - $500,000",
   "Above $500,000",
 ];
 
 export const FranchiseInquiryForm = () => {
   const [isSubmitting, setIsSubmitting] = useState(false);
   const { toast } = useToast();
 
   const form = useForm<FormData>({
     resolver: zodResolver(formSchema),
     defaultValues: {
       fullName: "",
       email: "",
       phone: "",
       location: "",
       investmentRange: "",
       message: "",
     },
   });
 
   const onSubmit = async (data: FormData) => {
     setIsSubmitting(true);
     
     // Simulate API call
     await new Promise((resolve) => setTimeout(resolve, 1500));
     
     toast({
       title: "Application Submitted!",
       description: "Thank you for your interest. Our team will contact you within 48 hours.",
     });
     
     form.reset();
     setIsSubmitting(false);
   };
 
   return (
     <section id="inquiry-form" className="py-20 bg-background">
       <div className="container mx-auto px-4">
         <div className="max-w-4xl mx-auto">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
             className="text-center mb-12"
           >
             <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
               Partnership <span className="text-primary italic">Form</span>
             </h2>
             <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
               If you are interested in partnering with us, kindly fill the form below
               enabling us to share further details
             </p>
           </motion.div>
 
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.7 }}
             className="bg-card p-8 md:p-12 rounded-3xl shadow-elevated"
           >
             <Form {...form}>
               <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <FormField
                     control={form.control}
                     name="fullName"
                     render={({ field }) => (
                       <FormItem>
                         <FormLabel>Full Name *</FormLabel>
                         <FormControl>
                           <Input placeholder="Enter your full name" {...field} />
                         </FormControl>
                         <FormMessage />
                       </FormItem>
                     )}
                   />
 
                   <FormField
                     control={form.control}
                     name="phone"
                     render={({ field }) => (
                       <FormItem>
                         <FormLabel>Mobile *</FormLabel>
                         <FormControl>
                           <Input placeholder="+971 XX XXX XXXX" {...field} />
                         </FormControl>
                         <FormMessage />
                       </FormItem>
                     )}
                   />
 
                   <FormField
                     control={form.control}
                     name="email"
                     render={({ field }) => (
                       <FormItem>
                         <FormLabel>Email *</FormLabel>
                         <FormControl>
                           <Input
                             type="email"
                             placeholder="your@email.com"
                             {...field}
                           />
                         </FormControl>
                         <FormMessage />
                       </FormItem>
                     )}
                   />
 
                   <FormField
                     control={form.control}
                     name="location"
                     render={({ field }) => (
                       <FormItem>
                         <FormLabel>Preferred Location *</FormLabel>
                         <FormControl>
                           <Input placeholder="City, Country" {...field} />
                         </FormControl>
                         <FormMessage />
                       </FormItem>
                     )}
                   />
                 </div>
 
                 <FormField
                   control={form.control}
                   name="investmentRange"
                   render={({ field }) => (
                     <FormItem>
                       {/* <FormLabel>Investment Range *</FormLabel>
                       <Select onValueChange={field.onChange} value={field.value}>
                         <FormControl>
                           <SelectTrigger>
                             <SelectValue placeholder="Select your investment range" />
                           </SelectTrigger>
                         </FormControl>
                         <SelectContent>
                           {investmentRanges.map((range) => (
                             <SelectItem key={range} value={range}>
                               {range}
                             </SelectItem>
                           ))}
                         </SelectContent>
                       </Select> */}
                       <FormMessage />
                     </FormItem>
                   )}
                 />
 
                 <FormField
                   control={form.control}
                   name="message"
                   render={({ field }) => (
                     <FormItem>
                       <FormLabel>Additional Comments</FormLabel>
                       <FormControl>
                         <Textarea
                           placeholder="Tell us about your experience, goals, or any questions you have..."
                           className="min-h-[120px] resize-none"
                           {...field}
                         />
                       </FormControl>
                       <FormMessage />
                     </FormItem>
                   )}
                 />
 
                 <div className="flex justify-center pt-4">
                   <Button
                     type="submit"
                     size="xl"
                     disabled={isSubmitting}
                     className="min-w-[200px]"
                   >
                     {isSubmitting ? (
                       <>
                         <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                         Submitting...
                       </>
                     ) : (
                       <>
                         Submit Application
                         <Send className="ml-2 h-5 w-5" />
                       </>
                     )}
                   </Button>
                 </div>
               </form>
             </Form>
           </motion.div>
         </div>
       </div>
     </section>
   );
 };
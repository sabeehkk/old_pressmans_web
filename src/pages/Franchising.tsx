 import { StickyHeader } from "@/components/StickyHeader";
 import { PageHeader } from "@/components/PageHeader";
 import { Footer } from "@/components/Footer";
 import { FranchisingHero } from "@/components/franchising/FranchisingHero";
 import { FranchiseBenefits } from "@/components/franchising/FranchiseBenefits";
 import { FranchisingPoints } from "@/components/franchising/FranchisingPoints";
 import { FranchiseProcess } from "@/components/franchising/FranchiseProcess";
 import { FranchiseInquiryForm } from "@/components/franchising/FranchiseInquiryForm";
 import { FranchiseTestimonials } from "@/components/franchising/FranchiseTestimonials";
 
 const Franchising = () => {
   return (
     <div className="min-h-screen bg-background">
       <PageHeader variant="dark" />
       <StickyHeader />
       
       <main>
         <FranchisingHero />
         <FranchiseBenefits />
         <FranchisingPoints />
         <FranchiseProcess />
         {/* <FranchiseTestimonials /> */}
         <FranchiseInquiryForm />
       </main>
 
       <Footer />
     </div>
   );
 };
 
 export default Franchising;
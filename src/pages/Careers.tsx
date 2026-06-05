import { StickyHeader } from "@/components/StickyHeader";
import { PageHeader } from "@/components/PageHeader";
import { Footer } from "@/components/Footer";
import { CareersHero } from "@/components/careers/CareersHero";
import { WhyJoinUs } from "@/components/careers/WhyJoinUs";
import { CompanyCulture } from "@/components/careers/CompanyCulture";
import { OpenPositions } from "@/components/careers/OpenPositions" ;
import { ApplicationForm } from "@/components/careers/ApplicationForm";

const Careers = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader variant="dark" />
      <StickyHeader />
      
      <main>
        <CareersHero />
        <WhyJoinUs />
        <CompanyCulture />
        <OpenPositions />
        <ApplicationForm />
      </main>

      <Footer />
    </div>
  );
};

export default Careers;

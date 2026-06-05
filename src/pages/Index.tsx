import { Navigation } from "@/components/Navigation";
import { StickyHeader } from "@/components/StickyHeader";
import { HeroSlider } from "@/components/HeroSlider";
import HeroSection from "@/components/Herosection";
import CategoriesSection from "@/components/CategoriesSection";
import { Footer } from "@/components/Footer";
import { PressmansPromise } from "@/components/PressmansPromise";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { GallerySection } from "@/components/GallerySection";
import VideoSection from "@/components/VideoSection";
import Deal from "@/components/dealoftheweak";
import InstagramFeed from "@/components/InstagramFeed";
import { useState } from "react";
import { useRegion } from "@/contexts/RegionContext";
import clsx from "clsx";
import indiaHomePageLogo from "../assets/logo_india/Icon JPG.jpg"
// Fresh build v11 - chunk rehash
const Index = () => {
  const [navColor, setNavColor] = useState("#ffffff");
  const { homeLogo, region } = useRegion();

  return (
    <main className="relative">
      <StickyHeader />

      {/* <img
        src={homeLogo}
        alt="Pressman's Home Logo"
        loading="eager"
        fetchPriority="high"
        className={clsx(
          "absolute top-6 left-6 md:left-12 z-30 w-24 h-24 md:w-28 md:h-28 object-contain",
          region === "india"
            ? "bg-transparent rounded-full   border-4 "
            : "rounded-full bg-cream shadow-elevated border-4 border-primary/30"
        )}
      /> */}
      {/* <img
          src={homeLogo}
          alt="Pressman's Home Logo"
          loading="eager"
          fetchPriority="high"
          className={clsx(
            "absolute top-6 left-6 md:left-12 z-30 w-24 h-24 md:w-28 md:h-28 object-contain",
            region === "india"
              ? "bg-white rounded-full border-4 border-gray-200 shadow-md"
              : "rounded-full bg-cream shadow-elevated border-4 border-primary/30"
          )}
        /> */}
{/* <img
  src={homeLogo}
  alt="Pressman's Home Logo"
  loading="eager"
  fetchPriority="high"
  className={clsx(
    "absolute top-6 left-6 md:left-12 z-30 w-24 h-24 md:w-28 md:h-28 object-contain transition-transform duration-300",
    region === "india"
      ? "bg-white rounded-full border-4 border-gray-200 shadow-md scale-110"
      : "rounded-full bg-cream shadow-elevated border-4 border-primary/30"
  )}
/> */}
<div
  className={clsx(
    "absolute top-6 left-6 md:left-12 z-30 w-24 h-24 md:w-28 md:h-28 rounded-full border-4 shadow-md flex items-center justify-center overflow-hidden",
    region === "india"
      ? "bg-white border-gray-200"
      : "bg-cream border-primary/30 shadow-elevated"
  )}
>
  {/* <img
    src={homeLogo}
    alt="Pressman's Home Logo"
    loading="eager"
    fetchPriority="high"
    className={clsx(
      "object-contain transition-transform duration-300",
      region === "india" ? "scale-110" : "scale-100"
    )}
  /> */}
  <img
  src={homeLogo}
  alt="Pressman's Home Logo"
  loading="eager"
  fetchPriority="high"
  className={clsx(
    "object-contain transition-transform duration-300",
    region === "india" ? "scale-[1.3]" : "scale-100"
  )}
/>
</div>
      <Navigation navTextColor={navColor} />
      <HeroSlider onThemeChange={setNavColor} />
      <HeroSection />
      <VideoSection />
      <CategoriesSection />
      <Deal />
      <InstagramFeed />
      <PressmansPromise />
      <TestimonialsSection />
      <Footer />
    </main>
  );
};
// const Index = () => {
//   const [navColor, setNavColor] = useState("#ffffff");
//   const { logo, region } = useRegion();

//   return (
//     <main className="relative">
//       <StickyHeader />
      
     
//       <img 
//         src={logo} 
//         alt="Pressman's Logo"
//         loading="eager"
//         decoding="sync"
//         fetchPriority="high"
//         className={clsx(
//           "absolute top-6 left-6 md:left-12 z-30 w-24 h-24 md:w-28 md:h-28 rounded-full object-cover shadow-elevated border-4 border-primary/30",
//           region === "india" ? "bg-white" : "bg-cream"
//         )}
//       />
     
      
//       <Navigation navTextColor={navColor} />
//       <HeroSlider onThemeChange={setNavColor} />
//       <HeroSection />
//       <VideoSection />
//       <CategoriesSection />
//       <Deal />
//       {/* <GallerySection /> */}
//       <InstagramFeed />
//       <PressmansPromise />
//       <TestimonialsSection />
//       <Footer />
//     </main>
//   );
// };

export default Index;

// import { Navigation } from "@/components/Navigation";
// import { StickyHeader } from "@/components/StickyHeader";
// import { HeroSlider } from "@/components/HeroSlider";
// import HeroSection from "@/components/Herosection";
// import CategoriesSection from "@/components/CategoriesSection";
// import { Footer } from "@/components/Footer";
// import { PressmansPromise } from "@/components/PressmansPromise";
// import { TestimonialsSection } from "@/components/TestimonialsSection";
// import { GallerySection } from "@/components/GallerySection";
// import VideoSection from "@/components/VideoSection";
// import Deal from "@/components/dealoftheweak";
// import { useState } from "react";
// import { useRegion } from "@/contexts/RegionContext";
// // Fresh build v8 - dynamic logo
// const Index = () => {

//    const [navColor, setNavColor] = useState("#ffffff");
//    const { logo } = useRegion();
//   return (
//     <main className="relative">
//       {/* Sticky Header - appears on scroll */}
//       <StickyHeader />
//       {/* Logo - positioned top-left matching reference */}
//       <img src={logo} alt="Pressman's Logo" className="absolute top-6 left-6 md:left-12 z-30 w-24 h-24 md:w-28 md:h-28 rounded-full bg-cream flex flex-col items-center justify-center shadow-elevated border-4 border-primary/30" />
//       {/* Navigation - positioned top-right */}
//       {/* <Navigation /> */}
//       <Navigation navTextColor={navColor} />
//       {/* Hero Slider */}
//       {/* <HeroSlider /> */}
//       <HeroSlider onThemeChange={setNavColor} />
//       <HeroSection />
//       <VideoSection />
//       <CategoriesSection />
//       <Deal />
//       <GallerySection />
//       <PressmansPromise />
//       <TestimonialsSection />
//       <Footer />
//     </main>
//   );
// };

// export default Index;

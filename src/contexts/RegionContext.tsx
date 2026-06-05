import { createContext, useContext, useState, ReactNode } from "react";

import logoIndia from "@/assets/Pressman's PNG.png";
import logoDubai from "@/assets/newlogo.png";
import indiaHomePageLogo from "@/assets/logo_india/Icon PNG.png";

export type Region = "india" | "dubai";

interface RegionContextType {
  region: Region;
  setRegion: (region: Region) => void;
  currency: string;
  currencySymbol: string;
  logo: string;       // default / header logo
  homeLogo: string;   // home page specific logo
}

const RegionContext = createContext<RegionContextType | undefined>(undefined);

const REGION_KEY = "pressmans-region";

export const RegionProvider = ({ children }: { children: ReactNode }) => {
  const [region, setRegionState] = useState<Region>(() => {
    const saved = localStorage.getItem(REGION_KEY);
    return saved === "india" || saved === "dubai" ? saved : "india";
  });

  const setRegion = (r: Region) => {
    setRegionState(r);
    localStorage.setItem(REGION_KEY, r);
  };

  const currency = region === "india" ? "INR" : "AED";
  const currencySymbol = region === "india" ? "₹" : "AED";

  const logo = region === "india" ? logoIndia : logoDubai;

  const homeLogo =
    region === "india" ? indiaHomePageLogo : logoDubai;

  return (
    <RegionContext.Provider
      value={{ region, setRegion, currency, currencySymbol, logo, homeLogo }}
    >
      {children}
    </RegionContext.Provider>
  );
};

export const useRegion = () => {
  const ctx = useContext(RegionContext);
  if (!ctx) throw new Error("useRegion must be used within RegionProvider");
  return ctx;
};
// import { createContext, useContext, useState, ReactNode } from "react";
// import logoIndia from "@/assets/Pressman's PNG.png";
// import logoDubai from "@/assets/newlogo.png";
// export type Region = "india" | "dubai";

// interface RegionContextType {
//   region: Region;
//   setRegion: (region: Region) => void;
//   currency: string;
//   currencySymbol: string;
//   logo: string;
// }

// const RegionContext = createContext<RegionContextType | undefined>(undefined);

// const REGION_KEY = "pressmans-region";

// export const RegionProvider = ({ children }: { children: ReactNode }) => {
//   const [region, setRegionState] = useState<Region>(() => {
//     const saved = localStorage.getItem(REGION_KEY);
//     return (saved === "india" || saved === "dubai") ? saved : "india";
//   });

//   const setRegion = (r: Region) => {
//     setRegionState(r);
//     localStorage.setItem(REGION_KEY, r);
//   };

//   const currency = region === "india" ? "INR" : "AED";
//   const currencySymbol = region === "india" ? "₹" : "AED";
//   const logo = region === "india" ? logoIndia : logoDubai;

//   return (
//     <RegionContext.Provider value={{ region, setRegion, currency, currencySymbol, logo }}>
//       {children}
//     </RegionContext.Provider>
//   );
// };

// export const useRegion = () => {
//   const ctx = useContext(RegionContext);
//   if (!ctx) throw new Error("useRegion must be used within RegionProvider");
//   return ctx;
// };

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRegion, Region } from "@/contexts/RegionContext";

// Dummy SVG flag components - replace these with actual flag SVGs later
const IndiaFlag = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect y="2.5" width="20" height="5" fill="#FF9933" />
    <rect y="7.5" width="20" height="5" fill="#FFFFFF" />
    <rect y="12.5" width="20" height="5" fill="#138808" />
    <circle cx="10" cy="10" r="2" fill="#000080" />
  </svg>
);

const DubaiFlag = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="6" height="20" fill="#FF0000" />
    <rect x="6" width="14" height="20" fill="#FFFFFF" />
    <rect x="6" y="6.67" width="14" height="6.66" fill="#00732F" />
    <rect x="6" y="13.33" width="14" height="6.67" fill="#000000" />
  </svg>
);

const regions: { id: Region; label: string; flag: React.ReactNode; countryName: string }[] = [
  { 
    id: "india", 
    label: "IN", 
    flag: <IndiaFlag />, 
    countryName: "India" 
  },            
  { 
    id: "dubai", 
    label: "AE", 
    flag: <DubaiFlag />, 
    countryName: "Dubai" 
  },                      
];

interface RegionSelectorProps {
  variant?: "light" | "dark";
}

export const RegionSelector = ({ variant = "dark" }: RegionSelectorProps) => {
  const { region, setRegion } = useRegion();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = regions.find((r) => r.id === region)!;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const textColor = variant === "light" ? "text-white" : "text-foreground";
  const bgColor = variant === "light" ? "bg-white/10 hover:bg-white/20" : "bg-muted hover:bg-accent";
  const dropdownBg = variant === "light" 
    ? "bg-white/10 backdrop-blur-md border border-white/20" 
    : "bg-background border border-border shadow-lg";
  const dropdownTextColor = variant === "light" ? "text-white" : "text-foreground";
  const hoverBgColor = variant === "light" ? "hover:bg-white/20" : "hover:bg-accent";
  const activeBgColor = variant === "light" ? "bg-white/20" : "bg-primary/10";

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium transition-all duration-200 ${bgColor} ${textColor}`}
      >
        <span className="flex items-center justify-center">
          {current.flag}
        </span>
        <span className="hidden sm:inline text-xs font-medium">{current.label}</span>
        <ChevronDown 
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} 
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={`absolute right-0 top-full mt-1.5 rounded-lg overflow-hidden z-50 min-w-[150px] ${dropdownBg}`}
          >
            {regions.map((r) => (
              <button
                key={r.id}
                onClick={() => {
                  setRegion(r.id);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm transition-colors duration-150 ${dropdownTextColor} ${
                  region === r.id
                    ? `${activeBgColor} font-semibold`
                    : `${hoverBgColor}`
                }`}
              >
                <span className="flex items-center justify-center w-4 h-4">
                  {r.flag}
                </span>
                <div className="flex flex-col items-start">
                  <span className="font-medium text-sm">{r.countryName}</span>
                  <span className={`text-xs ${variant === "light" ? "text-white/70" : "text-muted-foreground"}`}>
                    {r.label}
                  </span>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// import { useState, useRef, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ChevronDown } from "lucide-react";
// import { useRegion, Region } from "@/contexts/RegionContext";

// // Dummy SVG flag components - replace these with actual flag SVGs later
// const IndiaFlag = ({ className = "w-5 h-5" }) => (
//   <svg className={className} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <rect y="2.5" width="20" height="5" fill="#FF9933" />
//     <rect y="7.5" width="20" height="5" fill="#FFFFFF" />
//     <rect y="12.5" width="20" height="5" fill="#138808" />
//     <circle cx="10" cy="10" r="2" fill="#000080" />
//   </svg>
// );

// const DubaiFlag = ({ className = "w-5 h-5" }) => (
//   <svg className={className} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <rect width="6" height="20" fill="#FF0000" />
//     <rect x="6" width="14" height="20" fill="#FFFFFF" />
//     <rect x="6" y="6.67" width="14" height="6.66" fill="#00732F" />
//     <rect x="6" y="13.33" width="14" height="6.67" fill="#000000" />
//   </svg>
// );

// // Simple colored circle fallback if you prefer
// // const IndiaFlag = ({ className = "w-5 h-5" }) => (
// //   <div className={`${className} rounded-full bg-gradient-to-br from-[#FF9933] via-[#FFFFFF] to-[#138808] flex items-center justify-center text-[8px] font-bold`}>
// //     IN
// //   </div>
// // );

// // const DubaiFlag = ({ className = "w-5 h-5" }) => (
// //   <div className={`${className} rounded-full bg-gradient-to-br from-[#FF0000] via-[#FFFFFF] to-[#00732F] flex items-center justify-center text-[8px] font-bold`}>
// //     AE
// //   </div>
// // );

// const regions: { id: Region; label: string; flag: React.ReactNode; countryName: string }[] = [
//   { 
//     id: "india", 
//     label: "IN", 
//     flag: <IndiaFlag />, 
//     countryName: "India" 
//   },
//   { 
//     id: "dubai", 
//     label: "AE", 
//     flag: <DubaiFlag />, 
//     countryName: "Dubai" 
//   },
// ];

// interface RegionSelectorProps {
//   variant?: "light" | "dark";
// }

// export const RegionSelector = ({ variant = "dark" }: RegionSelectorProps) => {
//   const { region, setRegion } = useRegion();
//   const [open, setOpen] = useState(false);
//   const ref = useRef<HTMLDivElement>(null);

//   const current = regions.find((r) => r.id === region)!;

//   useEffect(() => {
//     const handler = (e: MouseEvent) => {
//       if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   const textColor = variant === "light" ? "text-white" : "text-foreground";
//   const bgColor = variant === "light" ? "bg-white/10 hover:bg-white/20" : "bg-muted hover:bg-accent";
//   const dropdownBg = variant === "light" 
//     ? "bg-white/10 backdrop-blur-md border border-white/20" 
//     : "bg-background border border-border shadow-lg";
//   const dropdownTextColor = variant === "light" ? "text-white" : "text-foreground";
//   const hoverBgColor = variant === "light" ? "hover:bg-white/20" : "hover:bg-accent";
//   const activeBgColor = variant === "light" ? "bg-white/20" : "bg-primary/10";

//   return (
//     <div ref={ref} className="relative">
//       <button
//         onClick={() => setOpen(!open)}
//         className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${bgColor} ${textColor}`}
//       >
//         <span className="flex items-center justify-center w-5 h-5">
//           {current.flag}
//         </span>
//         <span className="hidden sm:inline text-xs font-medium">{current.label}</span>
//         <ChevronDown 
//           className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} 
//         />
//       </button>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, y: -8, scale: 0.95 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -8, scale: 0.95 }}
//             transition={{ duration: 0.15 }}
//             className={`absolute right-0 top-full mt-2 rounded-xl overflow-hidden z-50 min-w-[180px] ${dropdownBg}`}
//           >
//             {regions.map((r) => (
//               <button
//                 key={r.id}
//                 onClick={() => {
//                   setRegion(r.id);
//                   setOpen(false);
//                 }}
//                 className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors duration-150 ${dropdownTextColor} ${
//                   region === r.id
//                     ? `${activeBgColor} font-semibold`
//                     : `${hoverBgColor}`
//                 }`}
//               >
//                 <span className="flex items-center justify-center w-6 h-6">
//                   {r.flag}
//                 </span>
//                 <div className="flex flex-col items-start">
//                   <span className="font-medium">{r.countryName}</span>
//                   <span className={`text-xs ${variant === "light" ? "text-white/70" : "text-muted-foreground"}`}>
//                     {r.label}
//                   </span>
//                 </div>
//               </button>
//             ))}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// import { useState, useRef, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ChevronDown } from "lucide-react";
// import { useRegion, Region } from "@/contexts/RegionContext";

// const regions: { id: Region; label: string; flag: string; countryName: string }[] = [
//   { id: "india", label: "IN", flag: "🇮🇳", countryName: "India" },
//   { id: "dubai", label: "AE", flag: "🇦🇪", countryName: "Dubai" },
// ];

// interface RegionSelectorProps {
//   variant?: "light" | "dark";
// }

// export const RegionSelector = ({ variant = "dark" }: RegionSelectorProps) => {
//   const { region, setRegion } = useRegion();
//   const [open, setOpen] = useState(false);
//   const ref = useRef<HTMLDivElement>(null);

//   const current = regions.find((r) => r.id === region)!;

//   useEffect(() => {
//     const handler = (e: MouseEvent) => {
//       if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   const textColor = variant === "light" ? "text-white" : "text-foreground";
//   const bgColor = variant === "light" ? "bg-white/10 hover:bg-white/20" : "bg-muted hover:bg-accent";
//   const dropdownBg = variant === "light" 
//     ? "bg-white/10 backdrop-blur-md border border-white/20" 
//     : "bg-background border border-border shadow-lg";
//   const dropdownTextColor = variant === "light" ? "text-white" : "text-foreground";
//   const hoverBgColor = variant === "light" ? "hover:bg-white/20" : "hover:bg-accent";
//   const activeBgColor = variant === "light" ? "bg-white/20" : "bg-primary/10";

//   return (
//     <div ref={ref} className="relative">
//       <button
//         onClick={() => setOpen(!open)}
//         className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${bgColor} ${textColor}`}
//       >
//         <span className="text-base leading-none">{current.flag}</span>
//         <span className="hidden sm:inline text-xs font-medium">{current.label}</span>
//         <ChevronDown 
//           className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} 
//         />
//       </button>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, y: -8, scale: 0.95 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -8, scale: 0.95 }}
//             transition={{ duration: 0.15 }}
//             className={`absolute right-0 top-full mt-2 rounded-xl overflow-hidden z-50 min-w-[160px] ${dropdownBg}`}
//           >
//             {regions.map((r) => (
//               <button
//                 key={r.id}
//                 onClick={() => {
//                   setRegion(r.id);
//                   setOpen(false);
//                 }}
//                 className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors duration-150 ${dropdownTextColor} ${
//                   region === r.id
//                     ? `${activeBgColor} font-semibold`
//                     : `${hoverBgColor}`
//                 }`}
//               >
//                 <span className="text-xl flex items-center justify-center w-6">
//                   {r.flag}
//                 </span>
//                 <div className="flex flex-col items-start">
//                   <span className="font-medium">{r.countryName}</span>
//                   <span className={`text-xs ${variant === "light" ? "text-white/70" : "text-muted-foreground"}`}>
//                     {r.label}
//                   </span>
//                 </div>
//               </button>
//             ))}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// import { useState, useRef, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ChevronDown } from "lucide-react";
// import { useRegion, Region } from "@/contexts/RegionContext";

// const regions: { id: Region; label: string; flag: string }[] = [
//   { id: "india", label: "IN", flag: "🇮🇳" },
//   { id: "dubai", label: "AE", flag: "🇦🇪" },
// ];

// interface RegionSelectorProps {
//   variant?: "light" | "dark";
// }

// export const RegionSelector = ({ variant = "dark" }: RegionSelectorProps) => {
//   const { region, setRegion } = useRegion();
//   const [open, setOpen] = useState(false);
//   const ref = useRef<HTMLDivElement>(null);

//   const current = regions.find((r) => r.id === region)!;

//   useEffect(() => {
//     const handler = (e: MouseEvent) => {
//       if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   const textColor = variant === "light" ? "text-white" : "text-foreground";
//   const bgColor = variant === "light" ? "bg-white/10 hover:bg-white/20" : "bg-muted hover:bg-accent";
//   const dropdownBg = "bg-background border border-border shadow-lg";

//   return (
//     <div ref={ref} className="relative">
//       <button
//         onClick={() => setOpen(!open)}
//         className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${bgColor} ${textColor}`}
//       >
//         <span className="text-lg leading-none">{current.flag}</span>
//         <span className="hidden sm:inline text-xs">{current.label}</span>
//         <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
//       </button>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, y: -8, scale: 0.95 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -8, scale: 0.95 }}
//             transition={{ duration: 0.15 }}
//             className={`absolute right-0 top-full mt-2 rounded-xl overflow-hidden z-50 min-w-[140px] ${dropdownBg}`}
//           >
//             {regions.map((r) => (
//               <button
//                 key={r.id}
//                 onClick={() => {
//                   setRegion(r.id);
//                   setOpen(false);
//                 }}
//                 className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-150 ${
//                   region === r.id
//                     ? "bg-primary/10 text-primary font-semibold"
//                     : "text-foreground hover:bg-accent"
//                 }`}
//               >
//                 <span className="text-xl">{r.flag}</span>
//                 <span>{r.id === "india" ? "India" : "Dubai"}</span>
//               </button>
//             ))}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

import { motion } from "framer-motion";
import logo from "@/assets/newlogo.png";

const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background">
      {/* Outer rotating ring */}
      <motion.div
        className="absolute w-32 h-32 rounded-full border-[3px] border-transparent border-t-primary border-r-primary/40"
        animate={{ rotate: 360 }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
      />

      {/* Inner pulsing ring */}
      <motion.div
        className="absolute w-24 h-24 rounded-full border-2 border-accent/30"
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Logo */}
      <motion.img
        src={logo}
        alt="Loading..."
        className="w-16 h-16 rounded-full object-cover"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      />

      {/* Subtle dot indicators */}
      <div className="absolute bottom-[calc(50%-80px)] flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-primary"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>
    </div>
  );
};

export default PageLoader;

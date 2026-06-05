import { motion } from "framer-motion";
import { MapPin, Phone, ExternalLink } from "lucide-react";
import logo from "@/assets/newlogo.png";

interface LocationCardProps {
  name: string;
  address: string;
  phone: string;
  mapLink?: string;
  index: number;
}

export const LocationCard = ({ name, address, phone, mapLink = "#", index }: LocationCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-[#F4E6C8] relative bg-card rounded-2xl border border-border/50 p-6 md:p-8 shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 overflow-hidden"
    >
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 rounded-bl-[100px] -mr-6 -mt-6 group-hover:scale-110 transition-transform duration-500" />
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Header with logo */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <h3 className="font-display !text-[#582414] text-xl md:text-2xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
              {name}
            </h3>
            <div className="flex items-start gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-accent" />
              <p className="text-sm md:text-base leading-relaxed text-[#582414]">{address}</p>
            </div>
          </div>
          <div className="flex-shrink-0 ml-4">
            <img 
              src={logo} 
              alt="Pressman's Logo" 
              loading="lazy"
              decoding="async"
              className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-accent/30 shadow-md group-hover:scale-110 group-hover:border-accent transition-all duration-300 image-smooth-load"
            />
          </div>
        </div>

        {/* Contact & Action */}
        <div className="mt-auto pt-4 border-t border-border/50">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <a 
              href={`tel:${phone.replace(/\s/g, '')}`}
              className="flex text-[#582414] items-center gap-2 text-foreground hover:text-accent transition-colors duration-300"
            >
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                <Phone className="w-4 h-4 text-accent group-hover:text-accent-foreground transition-colors duration-300" />
              </div>
              <span className="font-medium text-[#582414]">{phone}</span>
            </a>
            
            <motion.a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-full font-medium text-sm hover:bg-primary/90 transition-all duration-300 shadow-btn hover:shadow-elevated"
            >
              <ExternalLink className="w-4 h-4" />
              View Location
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

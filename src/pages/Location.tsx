import { motion } from "framer-motion";
import { MapPin, Clock, Utensils } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { StickyHeader } from "@/components/StickyHeader";
import { Footer } from "@/components/Footer";
import { LocationCard } from "@/components/location/LocationCard";
import aboutbg from "@/assets/background_images/about-bg-gray.webp";

const locations = [
  {
    name: "Pressman's Pressed Sandwich - JLT",
    address: "Saba Tower 1 - Jumeirah Lake Towers - Dubai - United Arab Emirates",
    phone: "+971 52 506 2502",
    mapLink: "https://maps.google.com/?q=Saba+Tower+1+Jumeirah+Lake+Towers+Dubai",
  },
  {
    name: "Pressman's Pressed Sandwiches - JAFZA",
    address: "X37J+X84 - Mina Jebel Ali - Jebel Ali Freezone - Dubai - United Arab Emirates",
    phone: "+971 52 550 8559",
    mapLink: "https://maps.google.com/?q=Jebel+Ali+Freezone+Dubai",
  },
  {
    name: "Pressman's Pressed Sandwich - Latifa Tower",
    address: "Latifa Towers, SZR Road - Dubai - United Arab Emirates",
    phone: "+971 52 506 2503",
    mapLink: "https://maps.google.com/?q=Latifa+Towers+SZR+Road+Dubai",
  },
  {
    name: "Pressman's Pressed Sandwich - EMAAR SQUARE",
    address: "BD-S1-G-R1, Emaar Square Building 1 Downtown Dubai",
    phone: "+971 50 937 0116",
    mapLink: "https://maps.google.com/?q=Emaar+Square+Downtown+Dubai",
  },
  {
    name: "Pressman's Pressed Sandwich - DAFZA",
    address: "DPG 21 DAFZA Square - Dubai - United Arab Emirates",
    phone: "+971 52 608 4780",
    mapLink: "https://maps.google.com/?q=Emaar+Square+Downtown+Dubai",
  },
  {
    name: "Pressman's Pressed Sandwich - Dubai Healthcare City",
    address: "Dubai Healthcare City - Dubai - United Arab Emirates",
    phone: "+971 58 227 0272",
    mapLink: "https://maps.google.com/?q=Emaar+Square+Downtown+Dubai",
  },
  {
    name: "Pressman's Pressed Sandwich - DSO",
    address: "Headquarter 1 - Dubai Silicon Oasis - Dubai - United Arab Emirates",
    phone: "+971 52 506 2496",
    mapLink: "https://maps.google.com/?q=Emaar+Square+Downtown+Dubai",
  },
  {
    name: "Pressman's Pressed Sandwich - Al Quoz",
    address: "United Pro Sports - Dubai - United Arab Emirates",
    phone: "+971 52 944 3073",
    mapLink: "https://maps.google.com/?q=Emaar+Square+Downtown+Dubai",
  },
  {
    name: "Pressman's Pressed Sandwich - Nad AL Sheeba",
    address: "ENBD Head Quarters Building , N Block , Ground Floor , Nad Al Sheeba Road ,Nad AL Sheeba",
    phone: "+971 50 516 4328",
    mapLink: "https://maps.google.com/?q=Emaar+Square+Downtown+Dubai",
  },
];

const Location = () => {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader variant="light" />
      <StickyHeader />

      {/* Hero Section */}
      <section  className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-yellow/30 to-gray-200 overflow-hidden" style={{ backgroundImage: `url(${aboutbg})` }}>
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent/40 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full text-accent mb-6"
          >
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-medium text-[#582414] ">Find Us Near You</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 !text-[#F5E400]"
          >
            Our <span className="text-accent italic !text-[#582414] ">Locations</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto !text-[#582414] "
          >
            Visit us at any of our premium outlets across Dubai. Fresh ingredients, 
            exceptional taste, and warm hospitality await you.
          </motion.p>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-8 border-y border-border/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-foreground"
            >
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <Clock className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground !text-[#582414]">Opening Hours</p>
                <p className="font-semibold text-[#582414]">8:00 AM - 10:00 PM</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-3 text-foreground"
            >
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <Utensils className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground !text-[#582414]">Locations</p>
                <p className="font-semibold text-[#582414]">9 Outlets in Dubai</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 text-foreground"
            >
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground !text-[#582414]">Delivery</p>
                <p className="font-semibold text-[#582414]">Available Citywide</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 !text-[#582414]">
            {locations.map((location, index) => (
              <LocationCard 
                key={location.name}
                name={location.name}
                address={location.address}
                phone={location.phone}
                mapLink={location.mapLink}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary/10" style={{ backgroundImage: `url(${aboutbg})` }}>
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4 !text-[#582414]">
              Can't Visit Us?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 !text-[#582414]">
              Order online and get your favorite pressed sandwiches delivered to your doorstep.
            </p>
            <motion.a
              href="/menu"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg hover:bg-primary/90 transition-all duration-300 shadow-btn hover:shadow-elevated"
            >
              Order Now
            </motion.a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Location;

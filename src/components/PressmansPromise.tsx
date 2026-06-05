import { motion } from "framer-motion";
import { Sparkles, Flame, Clock, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRegion } from "@/contexts/RegionContext";
import aboutbg from  "../assets/background_images/about-bg-gray.webp";
import feedbackbgbrown from "../assets/background_images/feedback-bg-brown.webp";
// import swiggy from "../assets/delivery/Swiggy_logo.png"
import swiggyLogo from "../assets/delivery/Swiggy_logo.png";
import zomatoLogo from "../assets/delivery/Zomato.svg.png"; // You need this file
import deliverooLogo from "../assets/delivery//deliveroonew.webp"; // You need this file
import uber from "../assets/delivery/uber-eats7529.logowik.com.webp"

const features = [
  {
    icon: Flame,
    title: "Hot & Fresh Food",
    description: "We do not pre-make any order. All our menu items are made to your order using only Fresh and Premium ingredients.",
  },
  {
    icon: Clock,
    title: "Quick Service",
    description: "We aim to prepare your order and serve within 8 minutes so that you can have more time to relish your food and enjoy a conversation.",
  },
  {
    icon: Wallet,
    title: "Healthy On Budget",
    description: "Our menu pricing is not only attractive for individuals but also for friends, families and kids who can simply spend good time and enjoy good food.",
  },
];

const stats = [
  { value: "97K", label: "Happy Customers" },
  { value: "72%", label: "Repeat Orders" },
  { value: "1.53M", label: "Meals Delivered" },
  { value: "9", label: "Locations" },
];


const deliveryApps = [
  { 
    name: "Swiggy", 
    color: "bg-orange-500 text-white",
    logo: swiggyLogo ,
    link:'https://www.swiggy.com/restaurants/pressmans-restaurant-and-cafe-koramangala-bangalore-1100000620'
  },
  { 
    name: "Zomato", 
    color: "bg-red-500 text-white",
    logo: zomatoLogo ,// Make sure to import this,
    link:'https://www.zomato.com/dubai/pressmans-trade-centre-area/reviews'
    
  },
  { 
    name: "Deliveroo", 
    color: "bg-teal-500 text-white",
    logo: deliverooLogo, // Make sure to import this
    link:'https://deliveroo.ae/menu/dubai/jlt-west/pressmans-pressed-sandwiches'
  },
  { 
    name: "Uber Eats", 
    color: "bg-teal-900 text-white",
    logo: uber // Make sure to import this
  },
];

export const PressmansPromise = () => {
  const { region } = useRegion();
  const brandColor = region === "india" ? "#8A2735" : "#582414";
  return (
    <section className="relative overflow-hidden" >
      {/* Yellow Promise Section */}
      <div className=" py-16 md:py-20" style={{ backgroundImage: `url(${aboutbg})` }}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="flex justify-center mb-4">
              <div className="p-3 rounded-full" style={{ backgroundColor: `${brandColor}15` }}>
                <Sparkles className="w-8 h-8" style={{ color: brandColor }} />
              </div>
            </div>
            <h2 className="font-display text-sm md:text-base uppercase tracking-[0.2em] font-semibold mb-3" style={{ color: brandColor }}>
              Pressman's Promise
            </h2>
            <p className="font-display text-xl md:text-2xl italic" style={{ color: `${brandColor}cc` }}>
              Visit a nearby Pressman's outlet today and we assure you:
            </p>
          </motion.div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
                style={{ borderColor: `${brandColor}33`, borderWidth: 2 }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: `${brandColor}15` }}>
                    <feature.icon className="w-6 h-6" style={{ color: brandColor }} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg md:text-xl font-semibold mb-2" style={{ color: brandColor }}>
                      {feature.title}
                    </h3>
                    <p className="font-sans text-sm leading-relaxed" style={{ color: `${brandColor}b3` }}>
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white py-10 md:py-14 border-y border-primary/10 ">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-1" style={{ color: brandColor }}>
                  {stat.value}
                </div>
                <div className="font-sans text-sm md:text-base" style={{ color: `${brandColor}99` }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Delivery Apps Section */}
      <div className=" py-16 md:py-20 relative overflow-hidden" style={{ backgroundImage: `url(${feedbackbgbrown})` }}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_hsl(var(--accent))_0%,_transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,_hsl(var(--accent))_0%,_transparent_40%)]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl text-cream mb-8 leading-relaxed">
              Find us on your favorite{" "}
              <span className="text-accent font-semibold !text-[#F5E400]">food delivery apps</span>
              {" "}and order ahead to skip the{" "}
              <span className="text-accent italic !text-[#F5E400]">rush</span>
            </h2>

<div className="flex flex-wrap justify-center gap-6 md:gap-8 mb-12">
  {deliveryApps.map((app, index) => (
         <a href={app.link} target="_blank" rel="noopener noreferrer" key={app.name}>
    <motion.div
      key={app.name}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100 
      }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ 
        scale: 1.1, 
        y: -8,
        rotateY: 5,
        boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
      }}
      whileTap={{ scale: 0.95 }}
      className="relative group"
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10" />
      {/* Main card */}
      <div className={`
        relative rounded-2xl shadow-xl cursor-pointer 
        flex items-center justify-center 
        w-28 h-28 md:w-32 md:h-32 lg:w-28 lg:h-28
        overflow-hidden
        transition-all duration-300
        ${app.color}
        border-2 border-white/30
        group-hover:border-white/50
        before:absolute before:inset-0 
        before:bg-gradient-to-br before:from-white/10 before:to-transparent
        before:opacity-0 group-hover:before:opacity-100
        before:transition-opacity before:duration-300
      `}>
        {/* Inner subtle shadow for depth */}
        <div className="absolute inset-0 rounded-2xl shadow-inner" />
        
        {/* Logo container with gradient overlay */}
        <div className="relative z-10 w-full h-full p-3 md:p-0 flex items-center justify-center">
          <img 
            src={app.logo} 
            alt={app.name} 
            className="w-full h-full object-contain drop-shadow-lg filter brightness-110 contrast-110 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-2xl" 
          />
        </div>
        
        {/* Hover effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      {/* App name badge */}
      <motion.div
        initial={{ opacity: 0, y: 5 }}
        whileHover={{ opacity: 1, y: 0 }}
        className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
      >
        <span className="bg-white/95 backdrop-blur-sm text-primary font-semibold text-xs px-3 py-1.5 rounded-full shadow-lg border border-white/20">
          {app.name}
        </span>
      </motion.div>
    </motion.div>
  </a>
  ))}
</div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Button
                variant="outline"
                size="lg"
                className="bg-cream text-primary border-2 border-cream hover:bg-cream/90 font-sans font-semibold px-8 py-6 text-base rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Order Now
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PressmansPromise;

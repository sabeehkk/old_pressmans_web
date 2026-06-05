import { motion } from "framer-motion";
import { Users, Heart, Sparkles, TrendingUp, Award, Coffee } from "lucide-react";

const benefits = [
  {
    icon: Users,
    title: "Collaborative Team",
    description: "Work alongside passionate food enthusiasts who share your love for culinary excellence."
  },
  {
    icon: Heart,
    title: "Employee Wellness",
    description: "Comprehensive health benefits and wellness programs to keep you at your best."
  },
  {
    icon: Sparkles,
    title: "Creative Freedom",
    description: "Express your creativity and contribute ideas that shape our menu and experience."
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Clear advancement paths with mentorship and professional development opportunities."
  },
  {
    icon: Award,
    title: "Recognition",
    description: "Your hard work and dedication are celebrated and rewarded at every milestone."
  },
  {
    icon: Coffee,
    title: "Great Perks",
    description: "Enjoy complimentary meals, flexible schedules, and exclusive employee discounts."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export const WhyJoinUs = () => {
  return (
    <section className="py-20 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-sans text-accent text-sm tracking-widest uppercase mb-3">
            Why Choose Us
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why Join <span className="italic text-accent">Pressman's?</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              variants={itemVariants}
              transition={{ duration: 0.5 }}
              className="group relative bg-card rounded-2xl p-8 border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-xl bg-accent/20 flex items-center justify-center mb-6 group-hover:bg-accent/30 transition-colors">
                <benefit.icon className="w-8 h-8 text-accent group-hover:scale-110 transition-transform" />
              </div>
              
              {/* Content */}
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="font-sans text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>

              {/* Decorative number */}
              <span className="absolute top-4 right-6 font-display text-6xl font-bold text-accent/10 group-hover:text-accent/20 transition-colors">
                {String(index + 1).padStart(2, '0')}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

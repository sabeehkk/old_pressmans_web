import { motion } from "framer-motion";
import { Utensils, Users2, Leaf, Star } from "lucide-react";

const culturePoints = [
  {
    icon: Utensils,
    title: "Passion for Food",
    description: "Every dish we create is a testament to our love for culinary arts and fresh ingredients."
  },
  {
    icon: Users2,
    title: "Family Spirit",
    description: "We're more than colleagues – we're a family that supports and grows together."
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Committed to eco-friendly practices and sourcing from local, sustainable suppliers."
  },
  {
    icon: Star,
    title: "Excellence",
    description: "We strive for perfection in every interaction, every meal, every day."
  }
];

export const CompanyCulture = () => {
  return (
    <section className="py-20 px-6 md:px-12 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80"
                alt="Our team at work"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
            </div>
            
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground rounded-2xl p-6 shadow-xl"
            >
              <p className="font-display text-4xl font-bold">100+</p>
              <p className="font-sans text-sm">Team Members</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="font-sans text-accent text-sm tracking-widest uppercase mb-3">
              Our Culture
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              A Place Where <span className="italic text-accent">Passion</span> Meets Purpose
            </h2>
            <p className="font-sans text-muted-foreground leading-relaxed mb-8">
              At Pressman's, we believe that great food starts with great people. Our culture is built 
              on collaboration, creativity, and a shared commitment to excellence. We foster an 
              environment where every team member can thrive and contribute to our legacy.
            </p>

            {/* Culture Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {culturePoints.map((point, index) => (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                    <point.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-semibold text-foreground mb-1">
                      {point.title}
                    </h4>
                    <p className="font-sans text-sm text-muted-foreground">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

import { motion } from "framer-motion";
import { MapPin, Clock, ArrowRight, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

const positions = [
    {
    title: "Service Crew",
    location: " United Arab Emirates",
    type: "Full-time",
    department: "Service",
    description: "Deliver outstanding hospitality and ensure every guest has a memorable dining experience."
  },
  {
    title: "Head Chef",
    location: " United Arab Emirates",
    type: "Full-time",
    department: "Kitchen",
    description: "Lead our culinary team and create exceptional dining experiences."
  },
  {
    title: "Sous Chef",
    location: " United Arab Emirates",
    type: "Full-time",
    department: "Kitchen",
    description: "Support the head chef and manage kitchen operations efficiently."
  },
  {
    title: "Restaurant Manager",
    location: " United Arab Emirates",
    type: "Full-time",
    department: "Management",
    description: "Oversee daily operations and ensure exceptional customer service."
  },
  {
    title: "Barista",
    location: " United Arab Emirates",
    type: "Part-time",
    department: "Beverages",
    description: "Craft artisanal coffee and beverages with passion and precision."
  },

];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0 }
};

export const OpenPositions = () => {
  const scrollToApplication = () => {
    const element = document.getElementById('application-form');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 px-6 md:px-12 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-sans text-accent text-sm tracking-widest uppercase mb-3">
            Join Our Team
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Open <span className="italic text-accent">Positions</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        {/* Positions List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {positions.map((position) => (
            <motion.div
              key={position.title}
              variants={itemVariants}
              transition={{ duration: 0.5 }}
              className="group bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Left Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-medium">
                      {position.department}
                    </span>
                    <span className="px-3 py-1 bg-secondary text-foreground rounded-full text-xs font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {position.type}
                    </span>
                  </div>
                  
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {position.title}
                  </h3>
                  
                  <p className="font-sans text-sm text-muted-foreground mb-3">
                    {position.description}
                  </p>
                  
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span className="font-sans text-sm">{position.location}</span>
                  </div>
                </div>

                {/* Apply Button */}
                <Button
                  onClick={scrollToApplication}
                  className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 group/btn"
                >
                  Apply Now
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* No matching position */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-8 text-center p-8 bg-card rounded-2xl border border-dashed border-border"
        >
          <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="font-sans text-muted-foreground mb-4">
            Don't see a position that fits? We're always looking for talented individuals.
          </p>
          <Button
            onClick={scrollToApplication}
            variant="outline"
            className="rounded-full"
          >
            Submit General Application
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

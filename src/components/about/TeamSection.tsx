import { motion } from "framer-motion";
import TeamMemberCard from "./TeamMemberCard";
import Founder from "../../assets/brand_owners/amit_gandhi_founder.webp"
import Founderthwo from "../../assets/brand_owners/neelesh_bhatnagar_founder.webp"
import Founderthree from "../../assets/brand_owners/ravani_sawanfounder.webp"

const teamMembers = [
  {
    name: "Sawan Ravani",
    role: "Co-Founder",
    image: Founderthree,
  },
  {
    name: "Amit Gandhi",
    role: "Co-Founder",
    image: Founder,
  },
  {
    name: "Neelesh Bhatnagar",
    role: "Partner",
    image: Founderthwo,
  },
];

const TeamSection = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-primary/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block text-accent font-semibold tracking-widest uppercase text-sm mb-4"
          >
            Our Team
          </motion.span>

          <motion.h2
            variants={fadeInUp}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6"
          >
            Meet Our Founders
          </motion.h2>

          <motion.div
            variants={fadeInUp}
            className="w-20 h-1 bg-gradient-to-r from-accent to-accent/50 rounded-full mx-auto"
          />
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {teamMembers.map((member, index) => (
            <TeamMemberCard
              key={member.name}
              name={member.name}
              role={member.role}
              image={member.image}
              index={index}
            />
          ))}
        </div>

        {/* Optional decorative element */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-primary/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Our leadership team brings decades of experience in hospitality and a shared passion for creating memorable dining experiences.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;

import { motion } from "framer-motion";
import { Target, Trophy, Clock, Heart, Utensils, Users } from "lucide-react";
import { StickyHeader } from "@/components/StickyHeader";
import { PageHeader } from "@/components/PageHeader";
import Footer from "@/components/Footer";
import TeamSection from "@/components/about/TeamSection";
import MediaCoverageSection from "@/components/about/MediaCoverageSection";
import aboutbg from "@/assets/background_images/about-bg-gray.webp";
import { GallerySection } from "@/components/GallerySection";

const About = () => {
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

  const values = [
    {
      icon: Heart,
      title: "Passion for Quality",
      description: "Every ingredient is hand-picked to ensure the finest taste and freshness.",
    },
    {
      icon: Users,
      title: "Community Focus",
      description: "Building meaningful connections with every community we serve.",
    },
    {
      icon: Utensils,
      title: "Culinary Excellence",
      description: "Crafting sandwiches that honor tradition while embracing innovation.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <PageHeader variant="light" />
      <StickyHeader />

      {/* Hero Banner */}
      <section 
        className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-optimized"
        style={{ backgroundImage: `url(${aboutbg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium tracking-wide mb-6">
              About Us
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6"
          >
            Best Delivered Categories
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center gap-4 text-primary/70"
          >
            <a href="/" className="hover:text-primary transition-colors duration-300">Home</a>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/40" />
            <span className="text-primary font-medium">About</span>
          </motion.div>
        </div>
      </section>

      {/* Pressman's Tale Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="order-2 lg:order-1"
            >
              <motion.span
                variants={fadeInUp}
                className="inline-block text-accent font-semibold tracking-widest uppercase text-sm mb-4"
              >
                Pressman's Tale
              </motion.span>
              
              <motion.h2
                variants={fadeInUp}
                className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight mb-6"
              >
                Dedication To This Historic Era Of Early 20th Century
              </motion.h2>
              
              <motion.div
                variants={fadeInUp}
                className="w-20 h-1 bg-gradient-to-r from-accent to-accent/50 rounded-full mb-8"
              />
              
              <motion.p
                variants={fadeInUp}
                className="text-primary/70 text-lg leading-relaxed mb-6"
              >
                Pressman's is a dedication to this historic era of early 20th century when sandwiches were first introduced to America. Very soon it captured the diet penchant of the country and became the way of life for Americans...
              </motion.p>
              
              <motion.p
                variants={fadeInUp}
                className="text-primary/70 text-lg leading-relaxed mb-6"
              >
                During that period in the midst of all the difficulties, people would have a reason to rejoice and forget the difficulties of life over a Sandwich... Simply stuffed with meat, cheese, fresh ingredients and wrapped in newspaper, the sandwich became a daily reason for people to interact with each other and detach themselves from their routine tensions of life...
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex items-center gap-6 pt-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-display text-2xl font-bold text-primary">100+</div>
                    <div className="text-sm text-primary/60">Years of Heritage</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="order-1 lg:order-2"
            >
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-3xl blur-2xl opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="relative overflow-hidden rounded-2xl shadow-2xl image-container">
                  <img
                    src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=700&fit=crop"
                    alt="Historic sandwich shop"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-[400px] md:h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700 image-smooth-load"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-60" />
                  
                  {/* Floating Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-5 py-3 rounded-xl shadow-lg"
                  >
                    <div className="text-primary font-display font-bold">Since 1920</div>
                    <div className="text-primary/60 text-sm">A Legacy of Taste</div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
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
              Our Thought
            </motion.span>
            
            <motion.h2
              variants={fadeInUp}
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary"
            >
              Pressman's Vision & Mission
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-3xl p-8 md:p-10 shadow-lg hover:shadow-2xl transition-all duration-500 border border-primary/10"
            >
              <div className="flex items-start gap-6">
                <div className="relative flex-shrink-0">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl border-2 border-primary/30 flex items-center justify-center group-hover:border-primary/50 transition-colors duration-300">
                    <div className="relative">
                      <Target className="w-10 h-10 md:w-12 md:h-12 text-primary" strokeWidth={1.5} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-accent" />
                      </div>
                    </div>
                  </div>
                  {/* Corner Decorations */}
                  <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-primary/40" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-primary/40" />
                  <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-primary/40" />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-primary/40" />
                </div>
                
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4 group-hover:text-primary/80 transition-colors">
                    Vision
                  </h3>
                  <p className="text-primary/70 text-lg leading-relaxed">
                    Pressman's vision is to become a household name known for keeping the originality and authenticity of true sandwich experience alive in the world.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-3xl p-8 md:p-10 shadow-lg hover:shadow-2xl transition-all duration-500 border border-primary/10"
            >
              <div className="flex items-start gap-6">
                <div className="relative flex-shrink-0">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl border-2 border-primary/30 flex items-center justify-center group-hover:border-primary/50 transition-colors duration-300">
                    <Trophy className="w-10 h-10 md:w-12 md:h-12 text-primary" strokeWidth={1.5} />
                  </div>
                  {/* Corner Decorations */}
                  <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-primary/40" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-primary/40" />
                  <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-primary/40" />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-primary/40" />
                </div>
                
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-primary mb-4 group-hover:text-primary/80 transition-colors">
                    Mission
                  </h3>
                  <p className="text-primary/70 text-lg leading-relaxed">
                    Pressman's should be known as the best sandwich brand not only for its food and service but also for its inter-person bonding with every community it has its foot-print in.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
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
              What We Stand For
            </motion.span>
            
            <motion.h2
              variants={fadeInUp}
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary"
            >
              Our Core Values
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group text-center p-8 rounded-3xl bg-gradient-to-b from-primary/5 to-transparent hover:from-primary/10 transition-all duration-500"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display text-xl font-bold text-primary mb-3">
                  {value.title}
                </h3>
                <p className="text-primary/70 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <TeamSection />

      {/* Media Coverage Section */}
      <MediaCoverageSection />
      <GallerySection />


      <Footer />
    </div>
  );
};

export default About;

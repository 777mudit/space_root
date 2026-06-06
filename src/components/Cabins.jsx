import { motion } from 'framer-motion';

const AmbienceStory = () => {
  // Animation settings for elements rising from below
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  // Stagger wrapper for the mosaic photo grid elements
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const imageHover = {
    scale: 1.05,
    transition: { duration: 0.6, ease: 'easeOut' }
  };

  return (
    <section id="story" className="py-24 px-6 md:px-16 lg:px-24 bg-neutral-950 w-full overflow-hidden relative">
      {/* Decorative Branding Watermark background */}
      <div className="absolute right-0 top-1/4 translate-x-1/3 text-[14rem] font-serif font-black text-neutral-900/30 select-none pointer-events-none hidden xl:block">
        EST. 2026
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* LEFT PANEL: TYPOGRAPHY, STORY, AND PHILOSOPHY */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="lg:col-span-5 flex flex-col items-start z-10"
        >
          <span className="text-xs tracking-[0.3em] uppercase font-bold text-[#a87b51] mb-4">
            Our Heritage
          </span>
          
          <h2 className="text-4xl md:text-5xl font-serif text-white tracking-wide mb-6 leading-tight">
            Where Modern Vision <br />
            <span className="italic font-light text-neutral-400">Meets Classic Roots</span>
          </h2>
          
          <p className="text-neutral-400 text-sm md:text-base font-light leading-relaxed mb-6">
            Born out of a deep reverence for traditional Italian culinary techniques, our kitchen thrives on pushing boundaries. We don’t just cook—we compose textures, balancing the simplicity of locally sourced grains with rich, complex aging profiles.
          </p>

          <blockquote className="border-l-2 border-[#a87b51] pl-4 my-2 italic text-neutral-300 font-serif text-base md:text-lg mb-8 bg-neutral-900/30 py-2 pr-2 rounded-r-md">
            "The magic happens when you respect the ingredient enough to let it speak for itself, but love it enough to experiment."
            <span className="block text-xs uppercase tracking-widest font-sans font-bold text-[#a87b51] mt-2 not-italic">
              — Executive Chef Marco Rossi
            </span>
          </blockquote>

          {/* Micro Brand Stat Row */}
          <div className="flex items-center justify-start gap-12 border-t border-neutral-900 pt-8 w-full">
            <div>
              <p className="text-2xl font-serif text-white">100%</p>
              <p className="text-[10px] tracking-widest uppercase text-neutral-500 font-semibold mt-1">Artisanal Sourdough</p>
            </div>
            <div>
              <p className="text-2xl font-serif text-white">45+ Days</p>
              <p className="text-[10px] tracking-widest uppercase text-neutral-500 font-semibold mt-1">Dry-Aged Cuts</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT PANEL: ASYMMETRIC OVERLAPPING MOSAIC GRID */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="lg:col-span-7 grid grid-cols-12 gap-4 relative"
        >
          {/* Main Large Anchoring Vertical Photo (The Dining Space) */}
          <motion.div 
            variants={fadeInUp}
            className="col-span-8 h-[350px] md:h-[480px] rounded-lg overflow-hidden border border-neutral-800 shadow-2xl bg-neutral-900"
          >
            <motion.img 
              whileHover={imageHover}
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800" 
              alt="Warmly-lit main dining room interior with velvet booths and rustic walls"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Top Overlapping Horizontal Photo (The Oven/Flame Action) */}
          <motion.div 
            variants={fadeInUp}
            className="col-span-4 h-[160px] md:h-[220px] self-start mt-8 -ml-8 relative z-20 rounded-lg overflow-hidden border border-neutral-800 shadow-2xl bg-neutral-900"
          >
            <motion.img 
              whileHover={imageHover}
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600" 
              alt="Artisanal wood-fired oven flames roasting fresh ingredients"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Bottom Overlapping Horizontal Photo (The Pour/Wine Cellar) */}
          <motion.div 
            variants={fadeInUp}
            className="col-span-6 col-start-7 -mt-24 h-[180px] md:h-[240px] relative z-30 rounded-lg overflow-hidden border border-neutral-800 shadow-2xl bg-neutral-900"
          >
            <motion.img 
              whileHover={imageHover}
              src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=600" 
              alt="Sommelier pouring vintage red wine into elegant glassware"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Subtle Abstract Accent Frame behind elements */}
          <div className="absolute -bottom-4 -left-4 w-32 h-32 border-b-2 border-l-2 border-[#a87b51]/20 rounded-bl-xl pointer-events-none -z-10"></div>
        </motion.div>

      </div>
    </section>
  );
};

export default AmbienceStory;
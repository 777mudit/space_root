import { motion } from 'framer-motion';

const Hero = () => {
  // Stagger arrangement for text content layout
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.25, delayChildren: 0.3 },
    },
  };

  // Text slide-up animation with smooth custom easing
  const textVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-start overflow-hidden bg-neutral-950">
      
      {/* BACKGROUND IMAGE WITH CINEMATIC SLOW-ZOOM ANIMATION */}
      <div className="absolute inset-0 w-full h-full select-none pointer-events-none">
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.5, ease: 'easeOut' }}
          className="w-full h-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1920" 
            alt="Signature Plated Dish in Rustic Italian Kitchen Scene" 
            className="object-cover w-full h-full object-center"
          />
        </motion.div>
        
        {/* Deep, Premium Vignette Overlay for Crisp Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/90 via-neutral-950/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-black/30"></div>
      </div>

      {/* FLOATING GOLDEN EMBERS LAYER (PURE CSS PARTICLES) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 mix-blend-screen opacity-70">
        <div className="absolute bottom-0 left-[10%] w-2 h-2 bg-amber-400 rounded-full blur-[1px] animate-float-slow"></div>
        <div className="absolute bottom-0 left-[25%] w-3 h-3 bg-orange-400 rounded-full blur-[2px] animate-float-fast"></div>
        <div className="absolute bottom-0 left-[45%] w-1.5 h-1.5 bg-amber-300 rounded-full blur-[1px] animate-float-medium"></div>
        <div className="absolute bottom-0 left-[60%] w-2.5 h-2.5 bg-yellow-500 rounded-full blur-[2px] animate-float-slow"></div>
        <div className="absolute bottom-0 left-[80%] w-2 h-2 bg-orange-500 rounded-full blur-[1px] animate-float-medium"></div>
      </div>

      {/* DYNAMIC TEXT AND CTA CONTAINER */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 max-w-4xl px-8 md:px-16 lg:px-24 w-full flex flex-col items-start text-left"
      >
        {/* Dynamic Pre-Title Tagline */}
        <motion.span 
          variants={textVariants}
          className="text-xs md:text-sm tracking-[0.4em] uppercase font-bold text-[#a87b51] mb-5"
        >
          Luxury Italian Experience
        </motion.span>

        {/* High-Impact Serif Typography */}
        <motion.h1 
          variants={textVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-normal text-white tracking-wide leading-[1.05] mb-8"
        >
          TASTE THE <br />
          <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-neutral-100 via-neutral-300 to-[#a87b51]">
            EXTRAORDINARY
          </span>
        </motion.h1>
        
        {/* Dual Actions layout */}
        <motion.div 
          variants={textVariants}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-6 w-full sm:w-auto mt-4"
        >
          {/* Main "Glow-Border" Interactive Booking CTA */}
          <a 
            href="#booking" 
            className="group relative px-8 py-4 bg-neutral-900/80 backdrop-blur-md text-white text-center rounded-sm text-sm font-semibold tracking-[0.2em] uppercase border border-white/20 hover:border-[#a87b51] transition-all duration-300 overflow-hidden shadow-2xl"
          >
            {/* Hover Glow Background Modifier */}
            <span className="absolute inset-0 w-full h-full bg-[#a87b51]/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></span>
            <span className="relative z-10">Book Your Table</span>
          </a>
          
          {/* Subtle Underlined Secondary CTA */}
          <a 
            href="#menu" 
            className="group relative py-3 text-white/80 hover:text-white text-center sm:text-left text-sm font-semibold tracking-[0.2em] uppercase transition-colors duration-300"
          >
            Explore Our Menu
            <span className="absolute bottom-1 left-0 w-full h-[1px] bg-white/40 group-hover:bg-[#a87b51] transition-colors duration-300"></span>
          </a>
        </motion.div>
      </motion.div>

      {/* Design System Frame Line Accent */}
      <div className="absolute right-12 bottom-0 top-0 w-[1px] bg-white/5 hidden lg:block"></div>
    </section>
  );
};

export default Hero;
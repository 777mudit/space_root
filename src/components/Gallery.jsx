import { motion } from 'framer-motion';

const Gallery = () => {
  // Array of 10 placeholder images (you will replace these with actual paths later)
  const images = [
    "/gallery_a.jpg", "/gallery_b.jpg", "/gallery_c.jpg", "/gallery_d.jpg", "/gallery_e.jpg",
    "/gallery_f.jpg", "/gallery_g.jpg", "/gallery_h.jpg", "/gallery_i.jpg", "/gallery_j.jpg"
  ];
  
  // Duplicating the array creates the seamless infinite loop
  const duplicatedImages = [...images, ...images];

  return (
    <section id="gallery" className="py-24 bg-[#fbf9f6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-[#3e2723]"
          >
            Inside <span className="text-[#a87b51]">Root Space</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto"
          >
            Take a visual tour of our beautifully designed, ergonomic, and inspiring workspaces.
          </motion.p>
        </div>
      </div>

      {/* The Infinite Scrolling Carousel Container */}
      <div className="relative w-full flex overflow-hidden">
        
        {/* Left and Right fade overlays to make the scrolling look premium */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-[#fbf9f6] to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-[#fbf9f6] to-transparent z-10"></div>

        <motion.div
          className="flex gap-4 md:gap-8 w-max px-4 md:px-8"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            ease: "linear",
            duration: 35, // Adjust this higher for slower scrolling, lower for faster
            repeat: Infinity,
          }}
        >
          {duplicatedImages.map((src, index) => (
            <div 
              key={index} 
              // Responsive sizing: smaller on mobile, larger on md+ screens
              className="relative flex-shrink-0 w-64 h-48 md:w-[400px] md:h-[280px] rounded-2xl overflow-hidden shadow-lg group"
            >
              <img
                src={src}
                alt={`Root Space Gallery ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 pointer-events-none"
              />
              {/* Subtle warm overlay that clears on hover for a nice effect */}
              <div className="absolute inset-0 bg-[#3e2723]/10 transition-opacity duration-500 group-hover:opacity-0"></div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
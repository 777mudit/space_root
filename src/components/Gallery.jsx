import { motion } from 'framer-motion';

const SOCIAL_MOCK_DATA = [
  {
    id: 1,
    type: 'review',
    author: 'Elena Rostova',
    role: 'Food Critic, Epicurean Magazine',
    content: 'The Truffle Tagliolini is an absolute revelation. Perfectly emulsified mountain butter paired with unmatched tableside theater. A must-visit luxury destination.',
    rating: 5,
    size: 'col-span-12 md:col-span-7'
  },
  {
    id: 2,
    type: 'ugc',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=600',
    likes: '1,240',
    comments: '42',
    handle: '@culinary_escapes',
    size: 'col-span-6 md:col-span-5 h-[320px]'
  },
  {
    id: 3,
    type: 'ugc',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=600',
    likes: '892',
    comments: '18',
    handle: '@mixology_weekly',
    size: 'col-span-6 md:col-span-4 h-[320px]'
  },
  {
    id: 4,
    type: 'event',
    title: 'Acoustic & Wine Evenings',
    schedule: 'Every Thursday Night | 8 PM onwards',
    details: 'Unwind with live micro-acoustic sets paired perfectly with curated, half-priced vintage reserve pours by our master sommelier.',
    size: 'col-span-12 md:col-span-8 bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800'
  }
];

const SocialProof = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="social" className="py-24 px-6 md:px-16 lg:px-24 bg-neutral-900 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs tracking-[0.3em] uppercase font-bold text-[#a87b51] mb-3 block">
            The Atmosphere Hub
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-white tracking-wide mb-4">
            Shared Experiences
          </h2>
          <div className="h-[1px] w-12 bg-[#a87b51] mx-auto mt-4"></div>
        </div>

        {/* ASYMMETRIC MOCK GRID COMPONENT */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-12 gap-6 md:gap-8"
        >
          {SOCIAL_MOCK_DATA.map((card) => {
            if (card.type === 'review') {
              return (
                <motion.div 
                  key={card.id} 
                  variants={itemVariants}
                  className={`${card.size} bg-neutral-950 p-8 rounded-lg border border-neutral-800/60 flex flex-col justify-between shadow-xl`}
                >
                  <div>
                    {/* Star Generation System */}
                    <div className="flex items-center gap-1 mb-6 text-[#a87b51]">
                      {[...Array(card.rating)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-neutral-200 font-serif text-lg md:text-xl italic leading-relaxed mb-6">
                      "{card.content}"
                    </p>
                  </div>
                  <div className="border-t border-neutral-900 pt-4 mt-4">
                    <h4 className="text-white font-medium text-sm tracking-wide">{card.author}</h4>
                    <p className="text-[#a87b51] text-xs font-light mt-0.5">{card.role}</p>
                  </div>
                </motion.div>
              );
            }

            if (card.type === 'ugc') {
              return (
                <motion.div 
                  key={card.id} 
                  variants={itemVariants}
                  className={`${card.size} group relative rounded-lg overflow-hidden border border-neutral-800/60 bg-neutral-950 shadow-xl`}
                >
                  <img 
                    src={card.image} 
                    alt="User snapshot" 
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Absolute Glassmorphic Social Overlay */}
                  <div className="absolute inset-0 bg-neutral-950/70 opacity-0 group-hover:opacity-100 backdrop-blur-sm transition-all duration-300 flex flex-col items-center justify-center gap-2 text-white z-10">
                    <span className="text-xs font-mono font-bold text-[#a87b51] mb-2">{card.handle}</span>
                    <div className="flex items-center gap-6 text-sm font-semibold tracking-wider">
                      <span className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 fill-current text-rose-500" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656l-6.828 6.829a1 1 0 01-1.414 0L3.172 10.3a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
                        {card.likes}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 fill-current text-amber-500" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" /></svg>
                        {card.comments}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            }

            if (card.type === 'event') {
              return (
                <motion.div 
                  key={card.id} 
                  variants={itemVariants}
                  className={`${card.size} p-8 rounded-lg flex flex-col justify-between relative overflow-hidden group shadow-xl`}
                >
                  {/* Subtle dynamic background flare */}
                  <div className="absolute right-0 top-0 w-48 h-48 bg-[#a87b51]/5 rounded-full blur-3xl pointer-events-none group-hover:bg-[#a87b51]/10 transition-colors duration-500"></div>
                  
                  <div>
                    <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#a87b51] border border-[#a87b51]/30 px-3 py-1 rounded-sm inline-block mb-4">
                      Live Experience
                    </span>
                    <h3 className="text-2xl font-serif text-white tracking-wide mb-2 mt-2">{card.title}</h3>
                    <p className="text-amber-400 font-mono text-xs tracking-wider mb-4">{card.schedule}</p>
                    <p className="text-neutral-400 text-sm font-light leading-relaxed max-w-xl">
                      {card.details}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-neutral-900 flex items-center justify-start text-[11px] tracking-[0.2em] uppercase font-bold text-[#a87b51] cursor-pointer">
                    <span>Learn More / Guestlist</span>
                    <svg className="w-3 h-3 ml-2 transform transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </motion.div>
              );
            }
            return null;
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default SocialProof;
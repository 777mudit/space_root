import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock data array structured perfectly for a high-end showcase menu
const MENU_DATA = [
  {
    id: 1,
    title: 'Truffle Tagliolini',
    category: 'pastas',
    price: '$34',
    tag: "Chef's Special",
    desc: 'Handmade egg pasta tossed in ultra-creamy mountain butter, finished tableside with shaved seasonal black truffles and aged Parmigiano-Reggiano.',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=800'
  },
  {
    id: 2,
    title: 'Wood-Fired Octopus',
    category: 'signatures',
    price: '$29',
    tag: 'Popular',
    desc: 'Tender Spanish octopus tentacle charred over oak, served atop a vibrant saffron potato purée, smoked paprika oil, and crispy caper berries.',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800'
  },
  {
    id: 3,
    title: 'Bistecca alla Fiorentina',
    category: 'entrees',
    price: '$85',
    tag: 'For Two',
    desc: 'A premium, thick-cut T-bone steak sourced from dry-aged Chianina beef, seasoned simply with sea salt and rosemary, grilled over hot embers.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800'
  },
  {
    id: 4,
    title: 'Deconstructed Tiramisu',
    category: 'desserts',
    price: '$16',
    tag: 'Classic',
    desc: 'Light espresso-soaked ladyfingers layered beautifully with whipped mascarpone cream, dark cocoa dust, and cold-brew reduction drops.',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=800'
  },
  {
    id: 5,
    title: 'Burrata Crostini',
    category: 'signatures',
    price: '$22',
    tag: 'Fresh',
    desc: 'Creamy Pugliese burrata set over artisanal sourdough toast, crowned with heirloom cherry tomatoes, wild basil oil, and aged balsamic glaze.',
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?q=80&w=800'
  },
  {
    id: 6,
    title: 'Saffron Smoked Risotto',
    category: 'pastas',
    price: '$31',
    tag: 'Vegetarian',
    desc: 'Acquerello carnaroli rice slowly cooked with rich vegetable broth, infused with Iranian saffron threads and whipped with cold whey butter.',
    image: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?q=80&w=800'
  }
];

const categories = [
  { id: 'signatures', name: 'Our Signatures' },
  { id: 'pastas', name: 'Artisanal Pastas' },
  { id: 'entrees', name: 'Main Entrées' },
  { id: 'desserts', name: 'Curated Desserts' }
];

const VisualMenu = () => {
  const [activeCategory, setActiveCategory] = useState('signatures');

  // Filter items instantly on the frontend
  const filteredItems = MENU_DATA.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 px-6 md:px-16 lg:px-24 bg-neutral-900 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* SECTION HEADER BLOCK */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-neutral-800 pb-8">
          <div>
            <span className="text-xs tracking-[0.3em] uppercase font-bold text-[#a87b51] mb-3 block">
              Culinary Artistry
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-white tracking-wide">
              Explore The Menu
            </h2>
          </div>
          <p className="text-neutral-400 max-w-md text-sm md:text-base font-light mt-4 md:mt-0 leading-relaxed">
            Every creation is designed balance texture, contrast, and clean flavor notes, crafted freshly by our master kitchen.
          </p>
        </div>

        {/* CATEGORY SWITCHER FILTER TABS */}
        <div className="flex flex-wrap items-center justify-start gap-2 md:gap-4 mb-12 overflow-x-auto pb-4 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-3 text-xs md:text-sm tracking-[0.15em] uppercase font-medium rounded-full transition-all duration-300 border whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-[#a87b51] text-white border-[#a87b51] shadow-lg shadow-[#a87b51]/10'
                  : 'bg-neutral-800/40 text-neutral-400 border-neutral-800 hover:text-white hover:border-neutral-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* ANIMATED INTERACTIVE MENU GRID */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-neutral-950 rounded-lg overflow-hidden border border-neutral-800/60 hover:border-neutral-700 transition-all duration-300 flex flex-col shadow-xl"
              >
                {/* Visual Image Header */}
                <div className="relative h-64 w-full overflow-hidden bg-neutral-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Subtle Dark Gradient Overlay over image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent"></div>
                  
                  {/* Absolute Badge Tag */}
                  {item.tag && (
                    <span className="absolute top-4 left-4 bg-neutral-950/80 backdrop-blur-md border border-white/10 text-[#a87b51] text-[10px] tracking-widest uppercase font-bold px-3 py-1 rounded-sm">
                      {item.tag}
                    </span>
                  )}
                </div>

                {/* Details Content Block */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Item Heading and Pricing row */}
                    <div className="flex items-baseline justify-between gap-4 mb-3">
                      <h3 className="text-xl font-serif text-white group-hover:text-[#a87b51] transition-colors duration-300">
                        {item.title}
                      </h3>
                      <span className="text-lg font-mono font-medium text-[#a87b51]">
                        {item.price}
                      </span>
                    </div>
                    
                    {/* Item Culinary Description */}
                    <p className="text-neutral-400 text-sm font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Micro Interaction Button for Client Presentation */}
                  <div className="mt-6 pt-4 border-t border-neutral-900 flex items-center justify-start text-[11px] tracking-[0.2em] uppercase font-semibold text-white/40 group-hover:text-[#a87b51] transition-colors duration-300">
                    <span>View Ingredients</span>
                    <svg className="w-3 h-3 ml-2 transform transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default VisualMenu;
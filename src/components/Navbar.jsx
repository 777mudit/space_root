import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: 'hero' },
    { name: 'Workstation', href: 'workstation' },
    { name: 'Cabins', href: 'cabins' },
    { name: 'Gallery', href: 'gallery' },
    { name: 'Contact', href: 'contact' },
  ];

  const handleMobileClick = (id) => {
    setIsOpen(false);
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - offset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }, 300);
  };

  return (
    <nav className="fixed w-full top-0 z-50 bg-[#fbf9f6] shadow-lg border-b border-[#d9cbb8]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo */}
          <div className="flex items-center h-20">
            <a href="#hero" className="flex items-center space-x-2">
              <img
                src="/logo.png"
                alt="Root Space"
                className="h-12 w-12 rounded-full border-2 border-[#a87b51] shadow-md"
              />
              <span className="text-[#3e2723] font-bold text-xl tracking-wider">
                RootSpace
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.href}`}
                className="relative text-[#3e2723] font-medium tracking-wide transition-colors duration-300 hover:text-[#a87b51] after:content-[''] after:block after:w-0 after:h-[2px] after:bg-[#a87b51] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#3e2723]">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#fbf9f6] border-t border-[#d9cbb8] shadow-inner"
          >
            <div className="px-6 pt-4 pb-6 space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleMobileClick(link.href)}
                  className="w-full text-left block px-4 py-3 text-lg font-semibold text-[#3e2723] hover:text-[#a87b51] rounded-md transition-colors duration-300"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

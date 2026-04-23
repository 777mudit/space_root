import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Workstation from './components/Workstation';
import Cabins from './components/Cabins';
import Gallery from './components/Gallery';
import ContactAndMap from './components/ContactAndMap';

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      
      <main className="pt-20">
        {/* IDs must match the hrefs in your Navbar */}
        <section id="hero">
          <Hero />
        </section>
        
        <section id="workstation">
          <Workstation />
        </section>
        
        <section id="cabins">
          <Cabins />
        </section>
        
        <section id="gallery">
          <Gallery />
        </section>
        
        <section id="contact">
          <ContactAndMap />
        </section>
      </main>

      <footer className="bg-[#3e2723] py-8 text-center">
        <p className="text-[#fbf9f6]/60 text-sm">
          &copy; {new Date().getFullYear()} Root Space. All rights reserved. 
        </p>
      </footer>
    </div>
  );
}

export default App;
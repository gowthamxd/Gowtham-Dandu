import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Mail, 
  Phone, 
  Instagram, 
  Twitter, 
  Github, 
  X,
  ChevronRight,
  Menu
} from 'lucide-react';

// --- Constants ---
const PROJECT_COUNT = 30;
const PROJECTS = Array.from({ length: PROJECT_COUNT }, (_, i) => ({
  id: i + 1,
  title: `Project ${String(i + 1).padStart(2, '0')}`,
  category: ['Art Direction', 'Visual Identity', 'Motion', 'Digital Design'][i % 4],
  id_str: String(i + 1).padStart(2, '0'),
  image: `https://picsum.photos/seed/portfolio-${i + 1}/800/1000`,
  description: "A deep dive into minimalist aesthetics and functional form, exploring the intersection of digital craft and physical essence.",
  year: 2024 - (i % 3)
}));

// --- Components ---

const Lightbox = ({ project, onClose }: { project: typeof PROJECTS[0] | null, onClose: () => void }) => {
  if (!project) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12 bg-bg/95 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        className="relative max-w-6xl w-full grid md:grid-cols-2 gap-8 items-center"
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute -top-12 right-0 p-2 hover:text-accent transition-colors"
        >
          <X className="w-8 h-8" />
        </button>

        <div className="aspect-[3/4] overflow-hidden bg-neutral-200">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="flex flex-col gap-6">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-widest opacity-50">{project.category}</span>
            <h2 className="text-5xl md:text-7xl font-serif">{project.title}</h2>
          </div>
          <p className="text-lg leading-relaxed opacity-80">{project.description}</p>
          <div className="pt-6 border-t border-ink/10 flex justify-between items-baseline font-serif italic">
            <span>Year — {project.year}</span>
            <motion.button 
              whileHover={{ x: 5 }}
              className="flex items-center gap-2 group"
            >
              View Case Study <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Smooth scroll helper
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-bg text-ink selection:bg-accent selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-40 p-6 md:p-10 mix-blend-difference pointer-events-none">
        <div className="max-w-[100%] mx-auto flex justify-between items-center pointer-events-auto">
          <button 
            onClick={() => scrollTo('home')}
            className="text-2xl font-serif italic tracking-tight hover:opacity-50 transition-opacity"
          >
            G.
          </button>
          <div className="hidden md:flex gap-12 font-medium uppercase text-xs tracking-[0.2em]">
            <button onClick={() => scrollTo('home')} className="hover:text-accent transition-colors">Home</button>
            <button onClick={() => scrollTo('portfolio')} className="hover:text-accent transition-colors">Portfolio</button>
            <button onClick={() => scrollTo('about')} className="hover:text-accent transition-colors">About</button>
          </div>
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 bg-bg p-10 flex flex-col justify-center gap-8 md:hidden"
          >
            <button onClick={() => setIsMenuOpen(false)} className="absolute top-10 right-10"><X /></button>
            {['Home', 'Portfolio', 'About'].map((item) => (
              <button 
                key={item}
                onClick={() => { scrollTo(item.toLowerCase()); setIsMenuOpen(false); }}
                className="text-5xl font-serif text-left border-b border-ink/10 pb-4"
              >
                {item}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="grid lg:grid-cols-[45%_55%] min-h-screen">
        {/* Left Panel: Hero & Identity (Sticky on Desktop) */}
        <section 
          id="home" 
          className="relative h-screen sticky top-0 bg-bg p-8 md:p-20 flex flex-col justify-between border-r border-ink/10 z-10"
        >
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-huge font-serif leading-none">
                PORT<br/>FOLIO
              </h1>
              <p className="mt-8 text-lg md:text-xl font-medium tracking-tight opacity-70 max-w-sm">
                Creative work by Gowtham. A collection of visual stories and digital experiences.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="relative aspect-video lg:aspect-square w-full bg-neutral-100 overflow-hidden shadow-2xl group"
            >
              <img 
                src="https://images.unsplash.com/photo-1515163840422-959c95279471?auto=format&fit=crop&q=80&w=1000" 
                alt="Creative Studio"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-accent/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </motion.div>
          </div>

          <motion.div 
            id="about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <h2 className="text-xl font-serif italic border-b border-ink/20 pb-2">About</h2>
              <div className="grid gap-4 text-sm font-medium tracking-tight">
                <a href="mailto:gowthamdandu999@gmail.com" className="flex items-center gap-3 hover:text-accent transition-colors group">
                  <Mail className="w-4 h-4" /> gowthamdandu999@gmail.com 
                  <ChevronRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </a>
                <span className="flex items-center gap-3">
                  <Phone className="w-4 h-4" /> (415) 555-0123
                </span>
              </div>
            </div>

            <div className="flex gap-6 opacity-60">
              <Instagram className="w-5 h-5 cursor-pointer hover:text-accent transition-colors" />
              <Twitter className="w-5 h-5 cursor-pointer hover:text-accent transition-colors" />
              <Github className="w-5 h-5 cursor-pointer hover:text-accent transition-colors" />
            </div>
            
            <button 
              onClick={() => scrollTo('portfolio')}
              className="group flex items-center gap-4 text-sm font-bold uppercase tracking-widest pt-4"
            >
              <span className="h-[1px] w-12 bg-ink/30 group-hover:w-20 group-hover:bg-accent transition-all duration-500" />
              View Portfolio
            </button>
          </motion.div>
        </section>

        {/* Right Panel: Project Index */}
        <section id="portfolio" className="relative p-0 pt-[1px]">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {PROJECTS.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 2) * 0.1 }}
                onClick={() => setSelectedProject(project)}
                className="aspect-[4/5] border-b border-r border-ink/10 relative overflow-hidden group cursor-pointer bg-neutral-200"
              >
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-bg/90 p-8 flex flex-col justify-between transition-all duration-500 transform translate-y-full group-hover:translate-y-0">
                  <span className="text-xs font-serif italic text-accent opacity-0 group-hover:opacity-100 transition-opacity delay-200">
                    {project.id_str} — {project.category}
                  </span>
                  <div>
                    <h3 className="text-4xl font-serif text-ink">{project.title}</h3>
                    <motion.div
                      whileHover={{ x: 10 }}
                      className="mt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
                    >
                      Enlarge <ArrowUpRight className="w-3 h-3" />
                    </motion.div>
                  </div>
                </div>

                {/* Project ID Indicator (Clean state) */}
                <div className="absolute top-6 right-6 text-[10px] font-bold opacity-30 group-hover:opacity-0 transition-opacity">
                  {project.id_str}
                </div>
              </motion.div>
            ))}
          </div>

          <footer className="p-12 md:p-20 text-center border-t border-ink/10 mt-[-1px]">
            <p className="text-xs font-medium uppercase tracking-[0.3em] opacity-40">
              &copy; 2026 G. Portfolio — Designed for Impact
            </p>
          </footer>
        </section>
      </main>

      <AnimatePresence>
        {selectedProject && (
          <Lightbox 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

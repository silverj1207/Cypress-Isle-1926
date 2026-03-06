import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-gold-500 font-sans tracking-[0.3em] uppercase text-sm sm:text-base mb-6 opacity-80">
          Mississippi, 1926
        </h2>
        <h1 className="font-display text-6xl sm:text-8xl md:text-9xl text-parchment mb-8 tracking-tighter text-glow">
          Cypress Isle
        </h1>
        <p className="font-serif text-xl sm:text-2xl text-parchment-dark max-w-2xl mx-auto leading-relaxed mb-12 italic">
          "모든 호의에는 반드시 육체로 지불해야 하는 대가가 있다."
        </p>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <a 
            href="#world" 
            className="inline-flex flex-col items-center text-gold-500 hover:text-gold-300 transition-colors duration-300"
          >
            <span className="font-sans text-xs uppercase tracking-widest mb-4">Enter the Swamp</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <ChevronDown size={24} strokeWidth={1} />
            </motion.div>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

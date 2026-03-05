import { motion } from "framer-motion";
import { Starfield } from "@/components/Decorations";
import { SubmissionForm } from "@/components/SubmissionForm";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative bg-background">
      {/* Absolute Background Elements */}
      <Starfield />
      
      {/* Decorative gradient orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-[100%] pointer-events-none opacity-50" />

      {/* Main Content Container */}
      <main className="flex-1 flex flex-col items-center px-4 sm:px-6 lg:px-8 pt-20 pb-24 relative z-10">
        
        {/* HERO HEADER */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm text-primary font-medium text-sm tracking-widest uppercase animate-float">
            Quran Recitation Competition
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-foreground mb-6 drop-shadow-lg" style={{ fontFamily: 'var(--font-display)' }}>
            Ramadan Special
            <span className="block text-primary mt-2 italic">Fest 2026</span>
          </h1>
          
          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            <div className="glass-panel px-6 py-4 rounded-2xl flex flex-col items-center min-w-[160px]">
              <span className="text-sm text-slate-300 uppercase tracking-wider mb-1">Champion Prize</span>
              <span className="text-3xl font-bold text-primary font-display">100 TK</span>
            </div>
            <div className="glass-panel px-6 py-4 rounded-2xl flex flex-col items-center min-w-[160px]">
              <span className="text-sm text-slate-300 uppercase tracking-wider mb-1">Submission Date</span>
              <span className="text-xl font-bold text-white font-display">6 - 16 Ramadan</span>
            </div>
            <div className="glass-panel px-6 py-4 rounded-2xl flex flex-col items-center min-w-[160px]">
              <span className="text-sm text-slate-300 uppercase tracking-wider mb-1">Entry Fee</span>
              <span className="text-3xl font-bold text-white font-display">Free</span>
            </div>
          </div>
        </motion.div>

        {/* DESCRIPTION SECTION */}
        <div className="w-full max-w-4xl mx-auto mb-12">
          <div className="bg-secondary rounded-3xl p-8 md:p-10 border border-primary/20 shadow-2xl relative overflow-hidden">
            {/* Decorative subtle lantern pattern background could go here */}
            <h2 className="text-2xl md:text-3xl font-display text-primary mb-4">Join the Celebration of Quran</h2>
            <p className="text-slate-300 text-lg leading-relaxed max-w-2xl">
              Embrace the spirit of Ramadan by sharing your beautiful voice. Participants from Class 5 to 10 are invited to recite any portion of the Holy Quran and submit their audio. Let your recitation inspire others during this blessed month.
            </p>
          </div>
        </div>

        {/* FORM SECTION */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full max-w-4xl mx-auto"
        >
          <div className="bg-card rounded-[2rem] p-6 sm:p-10 md:p-12 shadow-2xl shadow-black/40 border border-primary/20">
            <div className="mb-8 border-b border-primary/10 pb-6">
              <h3 className="text-3xl font-display font-bold text-primary">Submission Form</h3>
              <p className="text-slate-400 mt-2 text-lg">Please fill in your details carefully and upload your recitation.</p>
            </div>
            
            <SubmissionForm />
          </div>
        </motion.div>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-secondary/50 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col items-center">
          {/* using unspash image of a subtle lantern or star as requested by stock image rules - though an icon is better, i will use a text flourish */}
          <div className="w-12 h-1 bg-primary/50 rounded-full mb-6" />
          <h4 className="text-2xl font-display italic text-primary font-medium tracking-wide text-center">
            "May Allah accept your recitation."
          </h4>
          <p className="text-slate-500 text-sm mt-4">
            Ramadan Special Fest © 2026
          </p>
        </div>
      </footer>
    </div>
  );
}

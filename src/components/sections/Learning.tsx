import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STICKY_NOTES = [
  { id: 1, text: "How to center a div horizontally AND vertically?", rotate: -10, color: "bg-cyan-200 text-cyan-900 border-cyan-400 shadow-cyan-500/20" },
  { id: 2, text: "Is it completely free or just a free trial?", rotate: 8, color: "bg-violet-200 text-violet-900 border-violet-400 shadow-violet-500/20" },
  { id: 3, text: "How to exit vim?? (Asking for a friend)", rotate: -5, color: "bg-fuchsia-200 text-fuchsia-900 border-fuchsia-400 shadow-fuchsia-500/20" },
  { id: 4, text: "TypeError: undefined is not a function", rotate: 12, color: "bg-rose-200 text-rose-900 border-rose-400 shadow-rose-500/20" },
  { id: 5, text: "regex to validate email purely HTML", rotate: -15, color: "bg-yellow-200 text-yellow-900 border-yellow-400 shadow-yellow-500/20" }
];

export default function Learning() {
  const [clickedNotes, setClickedNotes] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef(null);

  const handleNoteClick = (id: number) => {
    if (!clickedNotes.includes(id)) {
      setClickedNotes([...clickedNotes, id]);
      try {
        const audio = new Audio("https://actions.google.com/sounds/v1/water/glass_water_pour.ogg");
        audio.volume = 0.2;
        audio.play().catch(() => {});
      } catch (e) {}
    }
  };

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section ref={containerRef} className="min-h-screen py-16 flex flex-col justify-center items-center relative bg-transparent overflow-hidden border-t border-gray-900/50">
      
      {/* Background StackOverflow mock with interactive copy button */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 0.6, scale: 1, y: 0 }}
        viewport={{ margin: "-100px" }}
        transition={{ duration: 1, type: "spring" }}
        className="absolute w-[90%] max-w-4xl mx-auto border border-gray-800 rounded-lg bg-[#09090b] shadow-[0_0_30px_rgba(6,182,212,0.05)] flex flex-col overflow-hidden"
      >
        <div className="h-8 bg-[#121214] border-b border-gray-800 flex items-center px-4 gap-2 w-full">
          <div className="flex gap-1.5 w-16">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80 hover:bg-red-500 cursor-pointer transition-colors"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 hover:bg-yellow-500 cursor-pointer transition-colors"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/80 hover:bg-green-500 cursor-pointer transition-colors"></div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="bg-[#09090b] px-4 py-0.5 text-[10px] text-gray-400 rounded-md font-sans flex items-center gap-1.5 border border-gray-800 shadow-inner">
              <span className="w-2 h-2 bg-orange-500 inline-block rounded-sm"></span>
              Stack Overflow - Where dreams are copy-pasted
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8 font-sans flex-1 overflow-hidden relative">
          <div className="h-6 w-3/4 max-w-md bg-gray-800/50 rounded-md mb-6"></div>
          
          <div className="flex gap-4">
            <div className="flex flex-col items-center gap-1 w-12">
              <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[14px] border-b-gray-700 cursor-pointer hover:border-b-cyan-500 transition-colors"></div>
              <span className="text-gray-400 font-bold text-lg">4,206</span>
              <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[14px] border-t-gray-700 cursor-pointer hover:border-t-cyan-500 transition-colors"></div>
            </div>
            
            <div className="flex-1">
              <div className="h-3 w-full bg-gray-800/80 rounded mb-2"></div>
              <div className="h-3 w-5/6 bg-gray-800/80 rounded mb-2"></div>
              <div className="h-3 w-4/6 bg-gray-800/80 rounded mb-6"></div>
              
              <div className="w-full bg-[#121214] rounded-md border border-gray-800 p-4 relative group overflow-hidden">
                <div className="absolute top-0 right-0 p-2 z-10">
                  <button 
                    onClick={handleCopy}
                    className="px-2 py-1 bg-cyan-600/20 text-cyan-400 hover:bg-cyan-600/40 hover:text-cyan-300 text-[10px] font-bold rounded transition-colors border border-cyan-500/30 relative overflow-hidden"
                  >
                    {copied ? "COPIED!" : "Copy code"}
                    <AnimatePresence>
                      {copied && <motion.span initial={{ opacity: 1, scale: 0 }} animate={{ opacity: 0, scale: 2 }} className="absolute inset-0 bg-cyan-400/30 rounded" />}
                    </AnimatePresence>
                  </button>
                </div>
                <div className="h-3 w-1/4 bg-green-500/20 rounded mb-3 text-green-400 text-[10px] flex items-center px-1.5 font-mono border border-green-500/30">✔ Accepted Solution</div>
                <div className="h-3 w-full bg-gray-800/60 rounded mb-2 mt-4 font-mono pl-3 border-l-2 border-cyan-500/50 relative"></div>
                <div className="h-3 w-2/3 bg-gray-800/60 rounded mb-2 font-mono pl-3 border-l-2 border-cyan-500/50"></div>
                <div className="h-3 w-1/2 bg-gray-800/60 rounded mb-2 font-mono pl-3 border-l-2 border-cyan-500/50"></div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="relative z-10 w-full max-w-5xl mx-auto h-[60vh] flex items-center justify-center pointer-events-none px-4">
        <motion.h2 
          className="text-3xl md:text-5xl lg:text-6xl font-black text-white mix-blend-difference z-[5] text-center pointer-events-none filter drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] leading-tight"
          whileHover={{ scale: 1.02 }}
        >
          The <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400">Google Everything</span> Era
        </motion.h2>

        {STICKY_NOTES.map((note, index) => {
          const isClicked = clickedNotes.includes(note.id);
          return (
            <motion.div
              key={note.id}
              drag
              dragConstraints={containerRef}
              dragElastic={0.5}
              dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
              initial={{ opacity: 0, x: (index % 2 === 0 ? -300 : 300), y: (Math.random() * 300 - 150), rotate: Math.random() * 90 - 45, scale: 0 }}
              whileInView={{ opacity: 1, x: (index - 2) * 150 + (Math.random()*40), y: (Math.random() * 200 - 100), rotate: note.rotate, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 50, damping: 15, delay: index * 0.15 + 0.3 }}
              whileHover={{ scale: 1.1, rotate: 0, zIndex: 50, transition: { duration: 0.2 } }}
              whileTap={{ cursor: "grabbing", scale: 1.05 }}
              onClick={() => handleNoteClick(note.id)}
              className={`absolute cursor-grab p-4 shadow-xl font-sans font-bold w-36 h-36 md:w-40 md:h-40 flex flex-col items-center justify-center text-center text-sm md:text-base transition-colors duration-300 pointer-events-auto select-none border border-black/10 ${
                isClicked ? "bg-red-500 text-white shadow-[0_0_25px_rgba(239,68,68,0.7)] ring-2 ring-red-400" : note.color
              }`}
            >
              {/* Tape or pin on top */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
                <div className="w-8 h-3 bg-white/50 rotate-[-2deg] shadow-[0_1px_1px_rgba(0,0,0,0.1)] transform -translate-y-1 border border-white/20"></div>
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={isClicked ? "bug" : "text"}
                  initial={{ opacity: 0, scale: 0.5, rotateX: 90 }}
                  animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                  exit={{ opacity: 0, scale: 0.5, rotateX: -90 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="w-full flex-1 flex items-center justify-center pt-2 leading-snug"
                >
                  {isClicked ? "FATAL ERROR\nCrying is accepted. 🐛" : note.text}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
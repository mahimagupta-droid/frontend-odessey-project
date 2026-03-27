import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function Hero() {
  const [text, setText] = useState("");
  const [isCompiled, setIsCompiled] = useState(false);
  const fullText = 'console.log("I want to be a developer...");';
  const constraintsRef = useRef(null);
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index + 1));
      index++;
      if (index === fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const handleRunCode = () => {
    setIsCompiled(true);
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.7 },
      colors: ['#22d3ee', '#8b5cf6', '#d946ef', '#f8fafc']
    });
    
    setTimeout(() => {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
    }, 1500);
  };

  return (
    <section ref={constraintsRef} className="min-h-screen flex flex-col justify-center items-center bg-transparent relative overflow-hidden px-4 py-16">
      
      {/* Defined matrix background elements in cyan/violet */}
      <div className="absolute inset-0 z-0 overflow-hidden opacity-10 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute font-mono text-xs ${i % 2 === 0 ? 'text-cyan-500' : 'text-violet-500'}`}
            initial={{ y: -100, x: Math.random() * window.innerWidth }}
            animate={{ y: window.innerHeight + 100 }}
            transition={{ repeat: Infinity, duration: Math.random() * 5 + 5, ease: "linear" }}
          >
            {Math.random() > 0.5 ? "1" : "0"}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        viewport={{ once: true }}
        className="w-full max-w-2xl flex flex-col items-center relative z-10"
      >
        <motion.div 
          drag 
          dragConstraints={constraintsRef}
          whileDrag={{ scale: 1.02, rotate: 1, cursor: "grabbing" }}
          className="w-full rounded-xl overflow-hidden border border-gray-800 shadow-[0_0_30px_rgba(6,182,212,0.1)] bg-[#0a0a0c]/90 backdrop-blur-xl cursor-grab relative ring-1 ring-white/5"
        >
          {/* Editor Header */}
          <div className="flex items-center px-4 py-2 bg-[#111115] border-b border-gray-800 relative select-none">
            <div className="flex gap-1.5 absolute left-4">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
            </div>
            <div className="mx-auto text-gray-400 text-xs font-mono tracking-wider flex items-center gap-1.5">
              <span className="text-cyan-400">⚡</span> index.js
            </div>
          </div>

          {/* Editor Body */}
          <div className="p-6 font-mono text-base md:text-lg text-gray-300 min-h-[160px] flex items-center relative group">
            <div className="flex flex-col text-gray-600 mr-4 select-none opacity-50 border-r border-gray-800 pr-3 text-sm md:text-base">
              <span>1</span><span>2</span><span>3</span>
            </div>
            
            <div className="relative inline-block drop-shadow-[0_0_8px_rgba(6,182,212,0.2)] self-start leading-relaxed pt-0.5">
              <span className="text-fuchsia-400 font-bold">const</span> <span className="text-cyan-400">dream</span> <span className="text-fuchsia-400 font-bold">=</span> <span className="text-violet-400 italic">async</span> <span className="text-gray-400">()</span> <span className="text-fuchsia-400 font-bold">=&gt;</span> <span className="text-gray-300">{"{"}</span>
              <br/>
              &nbsp;&nbsp;<span className="text-cyan-300">console</span>.<span className="text-violet-300">log</span>
              <span className="text-gray-400">(</span>
              <span className="text-green-300">"{text.split('"')[1] || ""}"</span>
              <span className="text-gray-400">)</span>
              {text === fullText ? <span className="text-gray-400">;</span> : null}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block w-2 h-4 md:h-5 bg-cyan-400 ml-1 align-middle"
              />
              <br/>
              <span className="text-gray-300">{"}"}</span><span className="text-gray-400">;</span>
            </div>
            
            <div className="absolute inset-0 bg-cyan-500/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </div>
        </motion.div>

        {/* Output Console Box */}
        <AnimatePresence>
          {isCompiled && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              className="w-[95%] mt-3 bg-[#0a0a0c] border border-gray-800 rounded-b-lg p-3 font-mono text-xs md:text-sm text-gray-300 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] z-0"
            >
              <div className="text-gray-500 mb-1.5 border-b border-gray-800 pb-1.5 flex justify-between uppercase tracking-widest text-[10px] font-bold">
                <span>Output</span>
                <span className="text-cyan-500">Exited with code 0</span>
              </div>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-gray-200 mt-1.5 leading-relaxed"
              >
                &gt; I want to be a developer...<br/>
                <motion.span 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  transition={{ delay: 1 }}
                  className="text-cyan-400 block mt-1.5 font-bold"
                >
                  ✓ Dream compilation successful! Loading reality...
                </motion.span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div 
          className="mt-8 flex justify-center h-12 w-full z-10"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: text.length === fullText.length ? 1 : 0, y: 0 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(6,182,212,0.4)" }}
            whileTap={{ scale: 0.95, filter: "brightness(0.8)" }}
            onClick={handleRunCode}
            disabled={isCompiled}
            className={`px-8 py-2 md:py-3 font-mono font-bold text-sm md:text-base rounded-lg transition-all border ${
              isCompiled 
                ? "bg-gray-800 border-gray-700 text-gray-500 cursor-not-allowed hidden" 
                : "bg-cyan-500 text-black border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:bg-cyan-400"
            }`}
          >
            ▶ EXECUTE DREAM
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

export default function Bugs() {
  const [bugsCount, setBugsCount] = useState(0);
  const [glitch, setGlitch] = useState(false);
  const [buttonPos, setButtonPos] = useState({ x: 0, y: 0 });
  const [errorLines, setErrorLines] = useState<string[]>([]);
  
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const coffeeHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const createBug = () => {
    setBugsCount(prev => prev + 1);
    setGlitch(true);
    
    const possibleErrors = [
      "  > Uncaught ReferenceError: 'sanity' is not defined",
      "  > TypeError: Cannot read properties of undefined",
      "  > Warning: Maximum update depth exceeded.",
      "  > RangeError: Maximum call stack size exceeded",
      "  > UNKNOWN_ERROR: Everything is fine.",
      "  > ERROR: 418 I'm a teapot",
    ];
    setErrorLines(prev => [...prev, possibleErrors[Math.floor(Math.random() * possibleErrors.length)]].slice(-4));
    
    if (bugsCount > 2) {
      setButtonPos({
        x: (Math.random() - 0.5) * 150,
        y: (Math.random() - 0.5) * 100
      });
    }

    setTimeout(() => setGlitch(false), 150);
  };

  useEffect(() => {
    if (bugsCount > 15 && bugsCount % 5 === 0) {
      document.body.style.transform = `translate(${(Math.random() - 0.5) * 8}px, ${(Math.random() - 0.5) * 8}px)`;
      setTimeout(() => document.body.style.transform = "translate(0px, 0px)", 100);
    }
  }, [bugsCount]);

  return (
    <section ref={sectionRef} className={`min-h-[80vh] py-16 flex flex-col justify-center items-center relative bg-transparent overflow-hidden ${glitch ? 'invert animate-[glitch_0.1s_ease-in-out_2]' : ''} transition-all duration-75 border-t border-gray-900/50`}>
      
      {/* Background glitch effect container */}
      <div className="absolute inset-0 z-0 bg-transparent flex justify-center items-center pointer-events-none opacity-20 hidden md:flex">
         <motion.div 
           animate={{ scale: [1, 1.1, 1], rotate: [0, 2, -2, 0], opacity: [0.1, 0.2, 0.1] }}
           transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
           className="w-[50vw] h-[50vw] border-2 border-red-500 rounded-full blur-[60px]"
         />
      </div>

      {/* Parallax raining bugs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 z-0">
         {[...Array(20)].map((_, i) => (
           <motion.div
             key={i}
             initial={{ y: -100 }}
             animate={{ y: typeof window !== "undefined" ? window.innerHeight + 100 : 1000 }}
             transition={{ 
               repeat: Infinity, 
               duration: Math.random() * 3 + 4, 
               delay: Math.random() * 4,
               ease: "linear"
             }}
             className="absolute text-xl md:text-3xl filter drop-shadow-[0_0_5px_rgba(239,68,68,0.3)]"
             style={{ left: Math.random() * 100 + "%" }}
           >
             🐛
           </motion.div>
         ))}
      </div>

      <div className="z-10 text-center flex flex-col items-center max-w-3xl px-4 w-full relative">
        <motion.h2 
          className="text-3xl md:text-4xl lg:text-5xl font-black text-red-500 tracking-tighter uppercase drop-shadow-[0_0_8px_rgba(239,68,68,0.6)] [text-shadow:_0_0_10px_rgba(239,68,68,0.5)] bg-clip-text text-transparent bg-gradient-to-r from-red-600 via-red-500 to-orange-500"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          It Works On My Machine
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full mt-6 bg-[#0a0a0c] border border-red-500/30 rounded-lg shadow-[0_0_20px_rgba(239,68,68,0.1)] overflow-hidden relative"
        >
          {bugsCount > 10 && <div className="absolute inset-0 pointer-events-none z-10 bg-red-900/10 animate-pulse" />}
          
          <div className="bg-[#121214] px-3 py-2 border-b border-red-500/30 flex items-center justify-between">
            <span className="text-red-400 font-mono font-bold tracking-widest text-[10px] uppercase">dev@machine ~ error.log</span>
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse border border-red-400"></span>
              <span className="w-2.5 h-2.5 bg-yellow-500/80 rounded-full"></span>
              <span className="w-2.5 h-2.5 bg-green-500/80 rounded-full"></span>
            </div>
          </div>
          <div className="p-4 md:p-5 font-mono text-left w-full h-auto min-h-[160px]">
            <div className="flex gap-2 mb-2 pb-2 border-b border-gray-800/50 text-[11px] md:text-xs">
              <span className="text-cyan-500 font-bold">~</span>
              <span className="text-gray-500 font-bold">➜</span>
              <span className="text-gray-200 font-bold">npm run build</span>
            </div>
            <div className="text-red-400 space-y-1 text-[10px] md:text-xs leading-relaxed break-all font-bold">
              <p>ERR! code ELIFECYCLE</p>
              <p>ERR! portfolio@1.0.0 build: `vite build`</p>
              <p>ERR! Exit status 1</p>
              <p className="font-black text-red-100 mt-3 text-xs md:text-sm drop-shadow-[0_0_4px_rgba(239,68,68,0.5)] bg-red-900/30 inline-block px-2 py-1 border border-red-500/30 rounded shadow-inner">
                TypeError: Cannot read properties of undefined
              </p>
              
              {/* Dynamic Error Feed */}
              <AnimatePresence>
                {errorLines.map((line, idx) => (
                  <motion.p
                    key={idx + line}
                    initial={{ opacity: 0, x: -10, height: 0 }}
                    animate={{ opacity: 1, x: 0, height: "auto" }}
                    className="text-orange-400 mt-1.5 border-l-2 border-orange-500 pl-2 py-0.5 text-[10px]"
                  >
                    {line}
                  </motion.p>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-col md:flex-row items-center gap-4 justify-center w-full min-h-[80px] relative">
          <div className="text-lg md:text-xl font-mono text-gray-400 font-bold whitespace-nowrap bg-[#0a0a0c] px-4 py-2 rounded-lg border border-gray-800 shadow-md">
            Bugs: <motion.span key={bugsCount} initial={{ scale: 1.5, color: "#fff" }} animate={{ scale: 1, color: "#ef4444" }} className="text-red-500 inline-block drop-shadow-[0_0_10px_rgba(239,68,68,0.4)]">{bugsCount === 0 ? "∞" : "∞ + " + bugsCount}</motion.span>
          </div>
          
          <motion.div
            animate={{ x: buttonPos.x, y: buttonPos.y }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="md:absolute md:relative z-50 md:left-2/3"
            onHoverStart={() => {
              if (bugsCount > 5) {
                setButtonPos({ x: (Math.random() - 0.5) * 150, y: (Math.random() - 0.5) * 100 });
              }
            }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={createBug}
              className="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white font-black text-base md:text-lg rounded-lg shadow-[3px_3px_0px_#7f1d1d] transition-colors active:shadow-[0px_0px_0px_#7f1d1d] active:translate-y-[3px] active:translate-x-[3px] border border-red-400 min-w-[130px] cursor-crosshair"
            >
              Fix Bug 🔨
            </motion.button>
          </motion.div>
        </div>
      </div>

      <div className="absolute right-4 md:right-8 bottom-6 w-20 md:w-28 h-28 md:h-36 border-[4px] border-gray-200 shadow-[0_0_15px_rgba(255,255,255,0.05)] border-t-0 rounded-b-xl flex items-end justify-center pb-1.5 opacity-40 z-20">
        <div className="absolute -right-5 top-4 w-5 h-8 border-[4px] border-gray-200 rounded-r-full border-l-0"></div>
        <motion.div 
          className="w-[88%] bg-amber-900 rounded-b-[16px] rounded-t-sm shadow-[inset_0_10px_10px_rgba(0,0,0,0.3)] relative overflow-hidden"
          style={{ height: coffeeHeight, minHeight: "10%" }}
        >
          {/* Coffee steam/bubbles inside */}
          <div className="absolute top-0 w-full h-1.5 bg-amber-800/80 rounded-t-sm animate-pulse"></div>
        </motion.div>
        <div className="absolute -top-6 text-[10px] md:text-xs font-black text-amber-500 tracking-widest bg-[#050505] px-2 py-0.5 rounded border border-gray-800 drop-shadow-[0_0_5px_rgba(245,158,11,0.5)]">COFFEE</div>
      </div>
    </section>
  );
}
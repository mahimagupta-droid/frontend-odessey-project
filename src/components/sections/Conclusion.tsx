import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const CARDS = [
  "Have you tried turning it off and on?",
  "Works on my machine 🤷‍♂️",
  "It's not a bug, it's an undocumented feature.",
  "Did you clear the cache?"
];

export default function Conclusion() {
  const [flipped, setFlipped] = useState<number[]>([]);
  const [avatars] = useState(["🤓", "🤯", "💀", "😎"]);
  const [avatarIndex, setAvatarIndex] = useState(0);
  const [restarting, setRestarting] = useState(false);
  
  const hasLeveledUp = useRef(false);

  const handleLevelUp = () => {
    if (hasLeveledUp.current) return;
    hasLeveledUp.current = true;
    
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setAvatarIndex(i % 4);
      if (i >= 3) {
        clearInterval(interval);
        setAvatarIndex(3);
        
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 25, spread: 360, ticks: 60, zIndex: 0 };
        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const intervalConfetti = setInterval(function() {
          const timeLeft = animationEnd - Date.now();
          if (timeLeft <= 0) return clearInterval(intervalConfetti);
          const particleCount = 40 * (timeLeft / duration);
          confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.2, 0.4), y: Math.random() - 0.2 } }));
          confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.6, 0.8), y: Math.random() - 0.2 } }));
        }, 250);
      }
    }, 400);
  };

  const flipCard = (index: number) => {
    if (!flipped.includes(index)) {
      setFlipped([...flipped, index]);
    }
  };

  const handleRestart = () => {
    setRestarting(true);
    setTimeout(() => {
      window.location.reload();
    }, 1500);
  };

  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-center relative bg-transparent border-t border-gray-900/50 pt-12 pb-20 px-4 overflow-hidden">
      
      {/* Absolute Black Hole effect container */}
      <AnimatePresence>
        {restarting && (
           <motion.div 
             initial={{ scale: 0, opacity: 0 }}
             animate={{ scale: 150, opacity: 1 }}
             transition={{ duration: 1.5, ease: "easeIn" }}
             className="absolute z-[9999] bg-[#050505] rounded-full w-4 h-4"
             style={{ top: "80%", left: "50%" }}
           />
        )}
      </AnimatePresence>

      <div className="absolute inset-0 pointer-events-none flex justify-center items-center overflow-hidden z-0">
        <div className="w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] bg-amber-500/10 blur-[100px] rounded-full mix-blend-screen" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", bounce: 0.5, duration: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        onViewportEnter={handleLevelUp}
        className="text-center z-10 flex flex-col items-center w-full max-w-4xl"
      >
        <motion.div 
          className="text-5xl md:text-7xl mb-5 filter drop-shadow-[0_0_20px_rgba(250,204,21,0.5)] cursor-pointer relative z-20"
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } })}
        >
           {avatars[avatarIndex]}
           <motion.div 
             animate={{ rotate: 360, scale: [1, 1.05, 1] }}
             transition={{ rotate: { repeat: Infinity, duration: 8, ease: "linear" }, scale: { repeat: Infinity, duration: 2 } }}
             className="absolute -inset-4 border-2 border-dashed border-amber-500/40 rounded-full pointer-events-none"
           />
           <motion.div 
             animate={{ rotate: -360 }}
             transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
             className="absolute -inset-8 border border-dotted border-yellow-500/50 rounded-full pointer-events-none"
           />
        </motion.div>

        <h2 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-500 to-amber-600 uppercase tracking-tight mb-3 drop-shadow-[0_0_8px_rgba(245,158,11,0.3)] filter z-10">
          Senior Dev Unlocked
        </h2>
        
        <p className="text-sm md:text-base text-gray-300 mb-10 max-w-xl font-light leading-relaxed drop-shadow-sm z-10 bg-[#0a0a0c]/80 backdrop-blur-md p-4 rounded-xl border border-gray-800/80 inline-block shadow-lg">
          You made it. Your stack trace is clean, your tests ignore errors safely, and you finally know the ultimate truths of programming.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full z-10 px-2 lg:px-0">
          {CARDS.map((card, idx) => {
            const isFlipped = flipped.includes(idx);
            return (
               <motion.div 
                 key={idx} 
                 whileHover={{ y: -6, scale: 1.02, filter: "brightness(1.1)" }}
                 className="relative w-full h-40 md:h-48 cursor-pointer group"
                 style={{ perspective: 1200 }}
                 onClick={() => flipCard(idx)}
               >
                 <motion.div 
                   className="w-full h-full relative transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
                   style={{ 
                     transformStyle: "preserve-3d", 
                     transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)" 
                   }}
                 >
                   {/* Front side */}
                   <div 
                     className="absolute inset-0 bg-gradient-to-br from-[#121214] to-[#0a0a0c] border border-gray-800 rounded-2xl flex flex-col items-center justify-center p-3 shadow-xl group-hover:border-amber-500/40 transition-colors"
                     style={{ backfaceVisibility: "hidden" }}
                   >
                     <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-[#050505] shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]"></div>
                     <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#050505] shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]"></div>
                     <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-[#050505] shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]"></div>
                     <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-[#050505] shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]"></div>
                     
                     <span className="text-4xl mb-2 filter drop-shadow-[0_0_8px_rgba(250,204,21,0.4)] transition-all">🏆</span>
                     <span className="text-amber-500/70 font-bold text-[10px] tracking-[0.2em] uppercase">Wisdom Card</span>
                     <span className="text-white text-lg font-bold mt-1">#{idx + 1}</span>
                   </div>
                   
                   {/* Back side */}
                   <div 
                     className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600 rounded-2xl flex items-center justify-center p-4 shadow-[0_0_20px_rgba(245,158,11,0.3)] text-[#050505] font-black text-base md:text-lg text-center border-2 border-yellow-200 transform-gpu overflow-hidden"
                     style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                   >
                     <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />
                     <span className="drop-shadow-sm leading-snug">"{card}"</span>
                   </div>
                 </motion.div>
               </motion.div>
            );
          })}
        </div>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,255,255,0.2)" }}
          whileTap={{ scale: 0.95 }}
          onClick={handleRestart}
          className="mt-12 px-6 py-3 bg-white text-black hover:bg-gray-200 rounded-full font-bold text-base transition-all shadow-lg flex items-center gap-2 uppercase tracking-wide relative z-20 overflow-hidden group border-2 border-gray-300"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out z-0" />
          <span className="relative z-10 flex items-center gap-2">
            git stash & Restart 🚀
          </span>
        </motion.button>
      </motion.div>
    </section>
  );
}
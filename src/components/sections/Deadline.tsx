import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const COMMITS = [
  "fix: button alignment",
  "fix: actually align button for real",
  "chore: who wrote this?",
  "feat: added console logs",
  "fix: removed console logs",
  "WIP: don't look at this",
  "test: plz pass I beg",
  "FINAL",
  "FINAL_REAL",
  "FINAL_REAL_PROMISE",
  "please work",
  "undo all changes because prod broke",
];

export default function Deadline() {
  const [time, setTime] = useState("01:59:59");
  const [commits, setCommits] = useState<string[]>([]);
  const [conflict, setConflict] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let s = 7199;
    const interval = setInterval(() => {
      s--;
      const hrs = Math.floor(s / 3600);
      const mins = Math.floor((s % 3600) / 60);
      const secs = s % 60;
      setTime(`0${hrs}:${mins < 10 ? '0'+mins : mins}:${secs < 10 ? '0'+secs : secs}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setCommits(prev => [...prev, COMMITS[i % COMMITS.length]].slice(-5));
      i++;
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let p = 0;
    const int = setInterval(() => {
      if (p < 99) {
        p += Math.random() * 5;
        if (p > 99) p = 99;
        setProgress(p);
      }
    }, 500);
    return () => clearInterval(int);
  }, []);

  return (
    <section className="h-[150vh] relative bg-transparent">
      {/* Sticky container for the locked scroll effect */}
      <div className="sticky top-0 h-screen flex flex-col justify-center items-center overflow-hidden border-t border-gray-900/50 border-b px-4">
        
        <motion.div 
          animate={{ opacity: [0.01, 0.04, 0.01] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0 bg-red-600 pointer-events-none" 
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.08)_0%,rgba(0,0,0,0)_60%)] pointer-events-none z-0" />

        <div className="text-center z-10 w-full max-w-4xl flex flex-col items-center">
          
          {/* Evil 99% Progress Bar */}
          <div className="w-full max-w-lg mb-8">
            <div className="flex justify-between text-red-500 font-mono text-[10px] md:text-xs uppercase tracking-widest font-bold mb-1.5">
              <span>Uploading to Production...</span>
              <span className="animate-pulse drop-shadow-[0_0_3px_rgba(239,68,68,0.8)]">{"["}{progress.toFixed(0)}%{"]"}</span>
            </div>
            <div className="w-full h-5 bg-[#0a0a0c] border border-red-900/50 overflow-hidden rounded relative">
              <motion.div 
                animate={{ width: `${progress}%` }}
                transition={{ type: "spring", bounce: 0, duration: 0.5 }}
                className="h-full bg-red-600 relative overflow-hidden"
              >
                <div className="absolute inset-0 w-[200%] bg-[repeating-linear-gradient(45deg,transparent,transparent_8px,rgba(0,0,0,0.3)_8px,rgba(0,0,0,0.3)_16px)] animate-[shimmer_2s_linear_infinite_reverse]"></div>
              </motion.div>
            </div>
            {progress === 99 && (
              <p className="text-red-400 font-mono text-[10px] mt-1.5 text-right">Error: ETIMEDOUT. Retrying in ∞ ms...</p>
            )}
          </div>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-gray-500 uppercase tracking-widest mb-4 border-b border-gray-800 pb-3 inline-block z-10">
            Deadline: <span className="text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]">T-2 Hours</span>
          </h2>

          <motion.div 
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-mono text-red-500 font-black tabular-nums tracking-tighter drop-shadow-[0_0_20px_rgba(239,68,68,0.8)] [text-shadow:_0_0_15px_rgba(239,68,68,1)] bg-[#050505] px-6 py-4 md:py-5 rounded-xl border border-red-900 mb-8 relative overflow-hidden shadow-[inset_0_0_30px_rgba(239,68,68,0.3)] z-10"
          >
            <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.6)_50%)] bg-[length:100%_4px] pointer-events-none mix-blend-overlay"></div>
            {time}
          </motion.div>

          {/* Commits Terminal */}
          <div className="w-full max-w-2xl bg-[#0a0a0c] border border-gray-800 rounded-lg p-5 font-mono text-xs md:text-sm text-left h-48 overflow-hidden relative shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col justify-end z-10">
             <AnimatePresence>
               {commits.map((msg, idx) => {
                 const isDesperate = msg.includes("FINAL") || msg.includes("undo") || msg.includes("plz");
                 return (
                   <motion.div
                     key={idx + msg + Date.now()}
                     initial={{ opacity: 0, x: -30, height: 0 }}
                     animate={{ opacity: 1, x: 0, height: "auto" }}
                     exit={{ opacity: 0, scale: 0.9 }}
                     className={`mb-3 whitespace-nowrap pl-3 border-l-2 ${isDesperate ? 'text-red-400 border-red-500 text-sm font-bold uppercase drop-shadow-[0_0_5px_rgba(239,68,68,0.6)]' : 'text-cyan-400 border-cyan-500/50'}`}
                   >
                     <span className={`mr-2 ${isDesperate ? 'text-red-500' : 'text-violet-400'} drop-shadow-[0_0_3px_rgba(139,92,246,0.3)]`}>{isDesperate ? 'FATAL' : 'commit'}</span>
                     {msg}
                   </motion.div>
                 );
               })}
             </AnimatePresence>
             <div className="absolute top-0 left-0 w-full h-12 bg-gradient-to-b from-[#0a0a0c] via-[#0a0a0c]/80 to-transparent pointer-events-none" />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setConflict(true)}
            className="mt-8 px-8 py-4 bg-red-950 hover:bg-red-900 text-white font-mono text-lg md:text-xl border-2 border-red-600 rounded-lg transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)] flex items-center justify-center gap-2 w-64 uppercase tracking-wider font-black z-20 hover:shadow-[0_0_30px_rgba(239,68,68,0.6)]"
          >
            git push --force
          </motion.button>

          {/* Merge Conflict Error Popup */}
          {conflict && (
            <div className="absolute inset-0 bg-[#050505]/90 backdrop-blur-sm z-[100] flex justify-center items-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="bg-[#0a0a0c] border-2 border-red-600 p-6 md:p-8 rounded-2xl shadow-[0_0_50px_rgba(239,68,68,0.5)] whitespace-pre font-mono text-left w-full max-w-xl relative overflow-hidden flex flex-col"
              >
                <div className="absolute top-0 left-0 w-full h-1.5 bg-red-500 animate-pulse"></div>
                <div className="text-red-500 font-extrabold mb-5 flex items-center gap-3 text-xl md:text-2xl border-b border-red-900/50 pb-4 filter drop-shadow-[0_0_8px_rgba(239,68,68,0.6)]">
                  <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center animate-ping text-white text-[10px]">!</span>
                  MERGE CONFLICT
                </div>
                <div className="text-gray-300 text-xs md:text-sm leading-relaxed bg-[#050505] p-4 rounded-lg border border-red-950 shadow-inner flex-1">
                  <span className="text-red-500 font-black">{"<<<<<<< HEAD"}</span><br/>
                  <div className="pl-4 text-cyan-400 font-bold bg-cyan-900/10 py-1.5 border-l-2 border-cyan-500 my-1.5">
                    renderApp(true); // works
                  </div>
                  <span className="text-red-500 font-black">{"======="}</span><br/>
                  <div className="pl-4 text-orange-400 font-bold bg-orange-900/10 py-1.5 border-l-2 border-orange-500 my-1.5">
                    renderApp(false); /* manager said no */
                  </div>
                  <span className="text-red-500 font-black">{">>>>>>> origin/main"}</span><br/>
                  <br/>
                  <span className="text-amber-500 text-[10px] md:text-xs font-black opacity-90 mt-4 block leading-snug bg-amber-900/10 p-3 border border-amber-700/50 rounded">
                    Fix conflicts to deploy. Or don't.
                  </span>
                </div>
                <div className="mt-6 flex gap-4">
                  <button onClick={() => setConflict(false)} className="flex-1 px-4 py-3 bg-red-600 text-white font-bold text-sm md:text-base hover:bg-red-500 rounded-lg border border-red-400 transition-colors">
                    --HARD RESET
                  </button>
                  <button onClick={() => setConflict(false)} className="flex-1 px-4 py-3 bg-[#0a0a0c] text-red-500 font-bold text-sm md:text-base hover:bg-[#121214] rounded-lg border border-red-900 transition-colors">
                    Ignore
                  </button>
                </div>
              </motion.div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import Hero from "./components/sections/Hero";
import Learning from "./components/sections/Learning";
import Bugs from "./components/sections/Bugs";
import Deadline from "./components/sections/Deadline";
import Conclusion from "./components/sections/Conclusion";

function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      if (target && (target.tagName.toLowerCase() === 'button' || target.closest('button') || target.tagName.toLowerCase() === 'a' || target.closest('.cursor-pointer') || target.closest('.cursor-grab'))) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  // We only render the decorative ring. The native OS cursor remains 
  // active for perfect clicking and scrolling UX.
  return (
    <motion.div
      className={`fixed top-0 left-0 rounded-full border-2 pointer-events-none z-[9999] mix-blend-screen hidden md:block transition-colors duration-200 ${isHovering ? 'border-fuchsia-500 bg-fuchsia-500/10' : 'border-cyan-400'}`}
      animate={{ 
        x: mousePosition.x - (isHovering ? 24 : 16), 
        y: mousePosition.y - (isHovering ? 24 : 16),
        width: isHovering ? 48 : 32,
        height: isHovering ? 48 : 32
      }}
      transition={{ type: "spring", stiffness: 800, damping: 30, mass: 0.1 }}
    />
  );
}

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-[#050505] text-gray-100 min-h-screen selection:bg-cyan-500/30 selection:text-cyan-200 font-sans overflow-x-hidden">
      <CustomCursor />
      
      {/* Scanline pattern for global CRT vibe */}
      <div className="fixed inset-0 pointer-events-none z-40 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.2)_50%)] bg-[length:100%_4px]" />

      {/* Cyberpunk defined scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 origin-left bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 z-[100] shadow-[0_0_15px_rgba(6,182,212,0.6)]"
        style={{ scaleX }}
      />
      
      <main className="relative z-10">
        <Hero />
        <Learning />
        <Bugs />
        <Deadline />
        <Conclusion />
      </main>
    </div>
  );
}

export default App;
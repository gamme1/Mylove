/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { Heart, Stars, MapPin, Sparkles, User } from "lucide-react";

const FloatingHeart = ({ delay = 0 }: { delay?: number; key?: any }) => {
  const [x, setX] = useState(0);
  const [size, setSize] = useState(20);

  useEffect(() => {
    setX(Math.random() * 100);
    setSize(Math.random() * (30 - 10) + 10);
  }, []);

  return (
    <motion.div
      initial={{ y: "110vh", opacity: 0, x: `${x}vw` }}
      animate={{
        y: "-10vh",
        opacity: [0, 0.6, 0.6, 0],
        x: [`${x}vw`, `${x + (Math.random() * 10 - 5)}vw`],
      }}
      transition={{
        duration: Math.random() * 10 + 15,
        repeat: Infinity,
        delay: delay,
        ease: "linear",
      }}
      className="fixed pointer-events-none z-0 text-romantic-rose/20"
      style={{ fontSize: size }}
    >
      <Heart fill="currentColor" />
    </motion.div>
  );
};

const Section = ({ children, className = "", id = "" }: { children: React.ReactNode; className?: string; id?: string }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    className={`min-h-screen flex flex-col items-center justify-center px-6 py-20 relative ${className}`}
  >
    {children}
  </motion.section>
);

export default function App() {
  const [hearts, setHearts] = useState<number[]>([]);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHearts(Array.from({ length: 25 }, (_, i) => i));
  }, []);

  const scrollToContent = () => {
    const nextSection = document.getElementById("message");
    nextSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative bg-romantic-pink/30 font-sans selection:bg-romantic-rose/20">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {hearts.map((i) => (
          <FloatingHeart key={i} delay={i * 0.8} />
        ))}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(252,228,236,0)_0%,rgba(255,255,255,0.8)_100%)]" />
      </div>

      {/* Hero Section */}
      <Section className="text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -top-12 -left-12 text-romantic-gold/30"
          >
            <Sparkles size={48} />
          </motion.div>
          
          <h1 className="font-script text-7xl md:text-9xl text-romantic-rose mb-4 drop-shadow-sm">
            Saliha ❤️
          </h1>
          
          <div className="flex items-center justify-center gap-3 text-romantic-gold font-medium tracking-widest uppercase text-xs md:text-sm mb-8">
            <span>Ethiopia</span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <MapPin size={16} />
            </motion.div>
            <span>France</span>
          </div>
          
          <p className="text-gray-600 italic text-lg md:text-xl max-w-md mx-auto mb-12">
            "From Ethiopia to France… love knows no distance"
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContent}
            className="bg-romantic-rose text-white px-10 py-4 rounded-full font-medium shadow-lg shadow-romantic-rose/30 hover:bg-romantic-rose/90 transition-colors"
          >
            Read My Heart
          </motion.button>
        </motion.div>
      </Section>

      {/* Love Message Section */}
      <Section id="message" className="bg-white/40">
        <div className="glass-card p-8 md:p-16 max-w-3xl w-full text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <Heart className="mx-auto text-romantic-rose mb-8" size={40} fill="currentColor" />
            <h2 className="font-script text-4xl md:text-5xl text-romantic-gold mb-8">My dear Saliha,</h2>
            
            <div className="space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed">
              <p>Even though we have never met, my heart feels close to you.</p>
              <p>Age is just a number, but what I feel is real and powerful.</p>
              <p className="pt-4">I admire your strength as a mother and the beautiful person you are.</p>
              <p className="font-medium text-romantic-rose">You are not alone…</p>
              <p>I see you, I respect you, and I care about you deeply.</p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Family Section */}
      <Section className="overflow-hidden">
        <div className="max-w-4xl w-full grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-square rounded-full bg-gradient-to-br from-romantic-pink to-romantic-gold/20 flex items-center justify-center p-8">
              <div className="text-center">
                <User size={80} className="text-romantic-rose mx-auto mb-4" />
                <Heart size={40} className="text-romantic-gold mx-auto animate-pulse" fill="currentColor" />
              </div>
            </div>
          </motion.div>

          <div className="text-left">
            <h2 className="font-script text-5xl text-romantic-rose mb-6">You and Nahel</h2>
            <div className="space-y-6 text-lg text-gray-700">
              <p className="font-medium text-romantic-gold uppercase tracking-wider text-sm">I don’t just like you…</p>
              <p>I respect your life and your journey.</p>
              <p>Nahel is part of your heart, and that means he matters to me too.</p>
              <p>I appreciate the love and strength you give as a mother.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Future Section */}
      <Section className="bg-gradient-to-b from-transparent to-white/60">
        <motion.div
          animate={{ 
            boxShadow: ["0 0 20px rgba(212,175,55,0.1)", "0 0 50px rgba(212,175,55,0.3)", "0 0 20px rgba(212,175,55,0.1)"] 
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="glass-card p-12 md:p-20 max-w-2xl w-full text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-romantic-gold to-transparent" />
          
          <h2 className="font-script text-5xl text-romantic-gold mb-10">One Day…</h2>
          
          <div className="space-y-8 text-xl text-gray-700">
            <p>One day, I hope we will meet, smile together, and build something real.</p>
            <p className="italic text-gray-500">Different countries, different lives… but maybe one future.</p>
            <motion.p 
              whileInView={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-2xl font-semibold text-romantic-rose"
            >
              Because love is powerful.
            </motion.p>
          </div>
          
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-romantic-gold to-transparent" />
        </motion.div>
      </Section>

      {/* Final Section */}
      <Section className="pb-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="text-center"
        >
          <Stars className="text-romantic-gold mx-auto mb-6 animate-spin-slow" size={48} />
          <h2 className="font-script text-6xl md:text-8xl text-romantic-rose mb-6">
            For you, Saliha ❤️
          </h2>
          <p className="text-romantic-gold font-medium tracking-[0.3em] uppercase text-sm">
            — From someone who truly cares
          </p>
        </motion.div>
      </Section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400 text-xs tracking-widest uppercase">
        <p>© {new Date().getFullYear()} • Made with Love</p>
      </footer>
    </div>
  );
}


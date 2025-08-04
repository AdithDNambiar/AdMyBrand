'use client';

import { useEffect, useState } from "react";
import Button from "./Button";
import { motion } from "framer-motion";

export default function Hero() {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) return null;

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-br from-[#0f172a] via-[#081324] to-black relative overflow-hidden">
      <motion.div
        className="absolute top-0 left-0 w-full h-full bg-white/5 backdrop-blur-3xl z-0 rounded-2xl pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      />
      <motion.img
        src="/logo.png"
        alt="Logo"
        className="w-20 mb-4 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      />
      <motion.h1
        className="text-4xl md:text-6xl font-bold mb-4 text-white z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Grow Your Business Smartly
      </motion.h1>
      <motion.p
        className="text-white/80 max-w-xl z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        World’s largest end‑to‑end marketing platform.
      </motion.p>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="z-10"
      >
        <Button className="mt-6 hover:scale-105 transition-transform duration-300">
          Get Started
        </Button>
      </motion.div>
    </section>
  );
}

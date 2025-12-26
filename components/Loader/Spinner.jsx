"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function SpinningCoin() {
  return (
    <div className="relative w-12.5 h-12.5 overflow-hidden">
      {/* Coin spin */}
      <motion.div
        animate={{ rotateY: 360 }}
        transition={{
          duration: 1.2,
          ease: "easeInOut",
          repeat: 1,
          repeatDelay: 1.5,
        }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <Image
          src="/starcoins.png"
          width={50}
          height={40}
          alt="coin"
          priority
        />
      </motion.div>

      {/* Shine / glimmer */}
      <motion.div
        className="absolute top-0 left-[-60%] w-[60%] h-full bg-white/40 rotate-12"
        animate={{ left: "120%" }}
        transition={{
          duration: 0.6,
          ease: "easeInOut",
          repeat: Infinity,
          repeatDelay: 2.1,
        }}
      />
    </div>
  );
}

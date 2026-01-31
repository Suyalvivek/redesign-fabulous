import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { TextScramble } from "./TextScramble";

// Loading Screen Component
export function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState(0);

  const loadingTexts = [
    "Initializing Creative Engine...",
    "Loading Brand Assets...",
    "Preparing Visual Experience...",
    "Almost Ready...",
  ];

  useEffect(() => {
    let interval = null;
    let completed = false;

    interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          if (!completed) {
            completed = true;
            if (typeof window !== "undefined")
              window.__FAB_LOADING_COMPLETE = true;
            setTimeout(() => {
              if (typeof onComplete === "function") onComplete();
            }, 500);
          }
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    return () => {
      clearInterval(interval);
    };
  }, [onComplete]);

  useEffect(() => {
    const textIndex = Math.floor(progress / 25);
    setCurrentText(Math.min(textIndex, loadingTexts.length - 1));
  }, [progress]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-background flex flex-col items-center justify-center"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>

      <div className="relative w-full max-w-md px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-2">
            <span className="gradient-text">
              <TextScramble text="FABULOUS" duration={700} />
            </span>
          </h1>
          <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase">
            Media Agency
          </p>
        </motion.div>

        <div className="relative h-[2px] bg-muted rounded-full overflow-hidden mb-6">
          <motion.div
            className="absolute inset-y-0 left-0 bg-primary red-glow"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        <div className="flex justify-between items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentText}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-sm text-muted-foreground"
            >
              <TextScramble
                key={currentText}
                text={loadingTexts[currentText]}
                duration={600}
              />
            </motion.p>
          </AnimatePresence>
          <span className="text-sm font-mono text-primary">{progress}%</span>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-primary"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-8 right-8 flex justify-between text-xs text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <span>INDIA • US • UK • CANADA • UAE</span>
        <span>EST. 2008</span>
      </motion.div>
    </motion.div>
  );
}

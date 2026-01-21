import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView, useMotionValue, useSpring } from 'framer-motion';
import {
  Building2, Globe, Megaphone, Search, BarChart3, Users, Instagram, FileText,
  Target, Briefcase, TrendingUp, Palette, Code, Smartphone, Video, ChevronDown,
  ShoppingCart, Stethoscope, GraduationCap, Plane, Store, Zap, LineChart,
  Mail, PenTool, Star, Monitor, Settings, Building
} from 'lucide-react';

export function TextScramble({ text, delay = 0, duration = 1000 }) {
  const [displayText, setDisplayText] = useState(text);
  const chars = "!<>-_\\/[]{}—=+*^?#________";

  useEffect(() => {
    let frame = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        let output = "";
        let complete = 0;

        for (let i = 0; i < text.length; i++) {
          if (frame > i) {
            output += text[i];
            complete++;
          } else {
            output += chars[Math.floor(Math.random() * chars.length)];
          }
        }

        setDisplayText(output);
        frame++;

        if (complete === text.length) {
          clearInterval(interval);
        }
      }, duration / text.length);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
  }, [text, delay, duration]);

  return <span>{displayText}</span>;
}

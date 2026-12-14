"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { BiLeftArrow, BiRightArrow } from "react-icons/bi";

// Utility for cleaner tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

import passesData from "../data/passes.json";

// --- Types & Data ---
type Pass = {
  id: string;
  name: string;
  thumbnail: string;
  basePrice: number;
  variants: { name: string; price: number; perks: string }[];
};

const AUTOPLAY_INTERVAL = 4000;

// --- Components ---

export default function Carousel() {
  const passes: Pass[] = (passesData as any).passes || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, passes.length - 1));
  }, [passes.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    if (isHovered) return;
    if (currentIndex >= passes.length - 1) return; // stop at last
    const timer = setInterval(() => {
      setCurrentIndex((prev) => Math.min(prev + 1, passes.length - 1));
    }, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [isHovered, currentIndex, passes.length]);

  return (
    <div className="relative w-full min-h-150 flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-transparent" />
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10 px-6 py-12">
        <div className="lg:col-span-4 flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-white">{passes[currentIndex]?.name}</h2>
          <p className="text-sm text-muted mt-2">Starting at INR {passes[currentIndex]?.basePrice}</p>

          <div className="mt-6 flex items-center gap-4">
            <button
              onClick={handlePrev}
              className="p-2 rounded-full bg-white/6 hover:bg-white/10 text-white"
              aria-label="Previous"
            >
              <BiLeftArrow />
            </button>

            <a
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md font-semibold"
              href={`https://wa.me/919638770089?text=${encodeURIComponent(
                `I want to buy ${passes[currentIndex]?.name}`,
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              Buy via WhatsApp
            </a>

            <button
              onClick={handleNext}
              className="p-2 rounded-full bg-white/6 hover:bg-white/10 text-white"
              aria-label="Next"
            >
              <BiRightArrow />
            </button>
          </div>

          <div className="mt-6 flex gap-2">
            {passes.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full ${idx === currentIndex ? "bg-primary" : "bg-white/20"}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        <div
          className="lg:col-span-8 overflow-hidden rounded-3xl"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="w-full h-[360px] relative">
            {passes.map((p, idx) => (
              <div
                key={p.id}
                className={`absolute inset-0 transition-opacity duration-500 ${idx === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"}`}
              >
                <img src={p.thumbnail} alt={p.name} className="w-full h-full object-cover rounded-3xl" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

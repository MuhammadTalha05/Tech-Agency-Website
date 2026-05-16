"use client";

import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { calendlyUrl } from "@/lib/utils";

export function FloatingCta() {
  return (
    <motion.a
      href={calendlyUrl}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.04, y: -2 }}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-electric px-5 py-3 text-sm font-bold text-white shadow-glow"
    >
      <CalendarDays className="h-4 w-4" />
      <span className="hidden sm:inline">Book Free Consultation</span>
      <span className="sm:hidden">Book Call</span>
    </motion.a>
  );
}

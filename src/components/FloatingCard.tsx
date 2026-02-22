"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FloatingCardProps {
  bgColor: string;
  textColor: string;
  rotation: number;
  delay?: number;
  className?: string;
  icon?: ReactNode;
  label?: string;
  children?: ReactNode; // We use children to handle the unique "John Doe" variant
}

export default function FloatingCard({
  bgColor,
  textColor,
  rotation,
  delay = 0,
  className = "",
  icon,
  label,
  children,
}: FloatingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: rotation }}
      transition={{ duration: 0.8, delay, type: "spring", bounce: 0.4 }}
      whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
      className={`absolute shadow-xl flex items-center gap-3 px-6 py-4 rounded-full ${bgColor} ${textColor} ${className}`}
    >
      {/* If custom children are passed (like the portal card), render them. Otherwise, render standard icon + label */}
      {children ? (
        children
      ) : (
        <>
          {icon}
          <span className="text-xl font-semibold tracking-wide">{label}</span>
        </>
      )}
    </motion.div>
  );
}
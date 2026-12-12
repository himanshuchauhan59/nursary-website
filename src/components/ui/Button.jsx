import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon = true,
  iconComponent: IconComponent,
  onClick,
  type = 'button',
  disabled = false,
  href,
  wiggle = false,
  bounce = false,
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-heading font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-full cursor-pointer select-none tracking-tight';

  const sizeStyles = {
    sm: 'text-xs px-4 py-2 gap-1.5',
    md: 'text-sm px-5.5 py-2.5 gap-2',
    lg: 'text-sm sm:text-base px-7 py-3.5 gap-2.5 font-bold'
  };

  const variantStyles = {
    primary:
      'bg-[#E89D16] text-[#152C22] hover:bg-[#F3AC28] shadow-[0_6px_20px_rgba(232,157,22,0.28)] border border-[#D48A0A]/40 focus-visible:ring-[#E89D16]',
    forest:
      'bg-[#152C22] text-[#F6F1E7] hover:bg-[#1E3E30] shadow-[0_6px_20px_rgba(21,44,34,0.22)] border border-[#152C22] focus-visible:ring-[#152C22]',
    terracotta:
      'bg-[#D15B3B] text-white hover:bg-[#BE4D2F] shadow-[0_6px_20px_rgba(209,91,59,0.28)] border border-[#D15B3B] focus-visible:ring-[#D15B3B]',
    emerald:
      'bg-[#2F855A] text-white hover:bg-[#276E4A] shadow-[0_6px_20px_rgba(47,133,90,0.28)] border border-[#2F855A] focus-visible:ring-[#2F855A]',
    sky:
      'bg-[#1D4ED8] text-white hover:bg-[#1E40AF] shadow-[0_6px_20px_rgba(29,78,216,0.26)] border border-[#1D4ED8] focus-visible:ring-[#1D4ED8]',
    secondary:
      'bg-[#ECE4D5] text-[#152C22] hover:bg-[#E2D7C3] border border-[#152C22]/15 focus-visible:ring-[#152C22]',
    outline:
      'bg-transparent text-[#152C22] border border-[#152C22]/25 hover:border-[#152C22] hover:bg-[#152C22]/5 focus-visible:ring-[#152C22]',
    'outline-light':
      'bg-transparent text-[#F6F1E7] border border-[#F6F1E7]/30 hover:border-[#F6F1E7] hover:bg-white/10 focus-visible:ring-[#F6F1E7]',
    dark:
      'bg-[#141D26] text-[#F6F1E7] hover:bg-[#1E293B] border border-[#141D26] focus-visible:ring-[#141D26]'
  };

  const content = (
    <>
      <span>{children}</span>
      {IconComponent ? (
        <IconComponent className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      ) : icon ? (
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      ) : null}
    </>
  );

  const hoverAnimation = bounce
    ? { y: -2, scale: 1.015 }
    : wiggle
    ? { rotate: [0, -1.5, 1.5, 0], scale: 1.015 }
    : { scale: 1.015 };

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={hoverAnimation}
        whileTap={{ scale: 0.98 }}
        className={`group ${baseStyles} ${sizeStyles[size]} ${variantStyles[variant] || variantStyles.primary} ${className}`}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={hoverAnimation}
      whileTap={{ scale: 0.98 }}
      className={`group ${baseStyles} ${sizeStyles[size]} ${variantStyles[variant] || variantStyles.primary} ${className}`}
      {...props}
    >
      {content}
    </motion.button>
  );
}

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";
  
  const variants = {
    primary: "bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-50 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100",
    secondary: "bg-neutral-100 text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-50 dark:hover:bg-neutral-700",
    outline: "border border-neutral-200 bg-transparent hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-800 dark:text-neutral-50",
    ghost: "bg-transparent hover:bg-neutral-100 dark:hover:bg-neutral-800 dark:text-neutral-50",
  };

  const sizes = {
    sm: "h-9 px-3 text-sm",
    md: "h-11 px-6 text-base",
    lg: "h-14 px-8 text-lg",
  };

  // Simple twMerge alternative since we didn't install tailwind-merge yet.
  // Wait, I didn't install tailwind-merge. I should probably just simple concat or install it.
  // I'll quickly check if I can just use simple template literals for now to save tokens/time, 
  // but tailwind-merge is standard. I'll stick to simple concat for this prototype as I didn't verify if I can install extra deps freely without asking, 
  // though I probably can. Actually, I'll just remove the import and handle it manually to be safe.
  
  const variantStyles = variants[variant];
  const sizeStyles = sizes[size];
  const widthStyles = fullWidth ? "w-full" : "";
  
  const combinedClassName = `${baseStyles} ${variantStyles} ${sizeStyles} ${widthStyles} ${className || ''}`;

  return (
    <button className={combinedClassName} {...props}>
      {children}
    </button>
  );
}

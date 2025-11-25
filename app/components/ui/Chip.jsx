import React from "react";

const Chip = ({ 
  label, 
  variant = "default", 
  size = "sm",
  className = "" 
}) => {
  const variants = {
    active: "bg-green-100 text-green-700 border-green-200",
    inactive: "bg-gray-100 text-gray-600 border-gray-200",
    disable: "bg-red-100 text-red-600 border-red-200",
    pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
    default: "bg-gray-100 text-gray-600 border-gray-200"
  };

  const sizes = {
    xs: "px-2 py-0.5 text-xs",
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1 text-sm"
  };

  const variantClass = variants[variant.toLowerCase()] || variants.default;
  const sizeClass = sizes[size] || sizes.sm;

  return (
    <span
      className={`inline-flex w-fit items-center rounded-full border font-medium ${variantClass} ${sizeClass} ${className}`}
    >
      {label}
    </span>
  );
};

export default Chip;
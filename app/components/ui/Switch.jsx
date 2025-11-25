"use client";
import { useState, useEffect, useCallback } from "react";

/**
 * Modern Switch component with improved theming and UI
 */
export default function Switch({
  checked,
  defaultChecked = false,
  onChange,
  size = "md",
  variant = "success",
  disabled = false,
  ariaLabel = "Toggle",
  label = "",
  className = "",
}) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  
  const isControlled = typeof checked === "boolean";
  const isOn = isControlled ? checked : internalChecked;

  useEffect(() => {
    if (!isControlled) setInternalChecked(defaultChecked);
  }, [defaultChecked, isControlled]);

  const toggle = useCallback(() => {
    if (disabled) return;
    const newVal = !isOn;
    if (!isControlled) setInternalChecked(newVal);
    if (onChange) onChange(newVal);
  }, [disabled, isControlled, isOn, onChange]);

  const onKeyDown = (e) => {
    if (disabled) return;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      toggle();
    }
  };

  // Size variants
  const sizeClasses = {
    sm: "w-9 h-5",
    md: "w-11 h-6",
    lg: "w-14 h-8"
  };

  const knobSizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-7 h-7"
  };

  const knobTranslate = {
    sm: isOn ? "translate-x-4" : "translate-x-0",
    md: isOn ? "translate-x-5" : "translate-x-0",
    lg: isOn ? "translate-x-6" : "translate-x-0"
  };

  // Theme variants
  const getTrackClasses = () => {
    if (disabled) {
      return "opacity-50";
    }

    const offState = "";
    
    switch (variant) {
      case "success":
        return isOn ? "bg-[#2E7D32]" : offState;
      case "warning":
        return isOn ? "bg-[#F37021]" : offState;
      case "danger":
        return isOn ? "bg-[#D32F2F]" : offState;
      default:
        return isOn ? "bg-[#0288D1]" : offState;
    }
  };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={toggle}
        onKeyDown={onKeyDown}
        className={`
          relative inline-flex items-center flex-shrink-0 rounded-full p-0.5
          transition-colors duration-200 ease-in-out
          ${sizeClasses[size] || sizeClasses.md}
          ${getTrackClasses()}
          ${disabled ? "cursor-not-allowed" : "cursor-pointer"}
          focus:outline-none
        `}
        style={{
          backgroundColor: isOn ? undefined : '#D9D9D9'
        }}
      >
        <span
          aria-hidden="true"
          className={`
            bg-white rounded-full shadow-sm transition-transform duration-200 ease-in-out
            ${knobSizeClasses[size] || knobSizeClasses.md}
            ${knobTranslate[size] || knobTranslate.md}
          `}
        />
      </button>

      {label && (
        <span
          onClick={() => !disabled && toggle()}
          className={`
            text-sm font-medium text-gray-900 dark:text-gray-600 select-none
            ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
          `}
        >
          {label}
        </span>
      )}
    </div>
  );
}

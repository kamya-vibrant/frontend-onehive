"use client";
import React, { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";

const SelectField = ({
  label,
  placeholder = "Select an option",
  value,
  onChange,
  options = [],
  error = "",
  className = "",
  labelClass = "",
  required = false,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    onChange(option);
    setIsOpen(false);
  };

  const selectedOption = options.find((option) => option.value === value);

  return (
    <div className={`w-full min-w-[80px] mb-2 ${className}`} ref={selectRef}>
      {label && (
        <label
          className={`block mb-1 text-sm font-medium text-[#212B37] ${labelClass}`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        <div
          className={`flex items-center justify-between whitespace-nowrap rounded-lg px-3 py-2 bg-[#F9FAFB] 
  min-w-[150px] max-w-full cursor-pointer ${
    error ? "border border-red-500" : "border border-transparent"
  } ${disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-50"} ${className}`}
          onClick={() => !disabled && setIsOpen(!isOpen)}
        >
          <span
            className={`flex-1 ${
              selectedOption ? "text-gray-700" : "text-[#A7A9AC]"
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <Icon
            icon={isOpen ? "bxs:up-arrow" : "bxs:down-arrow"}
            width={14}
            height={12}
            className="text-gray-400 ml-2 flex-shrink-0"
          />
        </div>

        {isOpen && !disabled && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto min-w-[80px]">
            {options.length === 0 ? (
              <div className="px-3 py-2 text-gray-500 text-sm">
                No options available
              </div>
            ) : (
              options.map((option) => (
                <div
                  key={option.id || option.value}
                  className={`px-3 py-2 cursor-pointer hover:bg-gray-50 text-sm ${
                    option.value === value
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-700"
                  }`}
                  onClick={() => handleSelect(option)}
                >
                  {option.label}
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default SelectField;

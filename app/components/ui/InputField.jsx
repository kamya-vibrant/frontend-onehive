import Image from "next/image";
import React, { useState } from "react";
import { Icon } from "@iconify/react";

const InputField = ({
  label,
  placeholder = "",
  value,
  onChange,
  type = "text",
  error = "",
  icon, // icon path
  iconPosition = "start", // start | end
  className = "",
  inputClass = "",
  rows = 4,
  labelClass = "", // for textarea
  required = false,
  iconSize = 15, // shows red asterisk
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const getInputType = () => {
    if (type === "password") {
      return showPassword ? "text" : "password";
    }
    return type;
  };
  return (
    <div className={`w-full mb-2 ${className}`}>
      {label && (
        <label
          className={`block mb-1 text-sm font-medium text-[#212B37] ${labelClass}`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div
        className={`flex items-center rounded-lg px-3 py-2 bg-[#F9FAFB] ${
          error ? "border border-red-500" : "border border-transparent"
        }`}
      >
        {/* Icon at START */}
        {icon &&
          iconPosition === "start" &&
          (icon.includes(":") ? (
            <Icon
              icon={icon}
              width={iconSize}
              height={iconSize}
              className="mr-2 opacity-70"
            />
          ) : (
            <Image
              src={icon}
              alt="icon"
              width={iconSize}
              height={iconSize}
              className="mr-2 opacity-70"
            />
          ))}

        {type === "textarea" ? (
          <textarea
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            rows={rows}
            className={`flex-1 outline-none text-gray-700 placeholder:text-[#A7A9AC] resize-none ${inputClass}`}
          />
        ) : (
          <input
            type={getInputType()}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className={`flex-1 outline-none text-gray-700 placeholder:text-[#A7A9AC] ${inputClass}`}
          />
        )}

        {/* Password toggle icon */}
        {type === "password" && (
          <Icon
            icon={showPassword ? "iconamoon:eye-light" : "formkit:eyeclosed"}
            width={20}
            height={20}
            className="ml-2 opacity-70 cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          />
        )}

        {/* Icon at END */}
        {icon &&
          iconPosition === "end" &&
          type !== "password" &&
          (icon.includes(":") ? (
            <Icon
              icon={icon}
              width={iconSize}
              height={iconSize}
              className="ml-2 opacity-70"
            />
          ) : (
            <Image
              src={icon}
              alt="icon"
              width={iconSize}
              height={iconSize}
              className="ml-2 opacity-70"
            />
          ))}
      </div>

      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default InputField;

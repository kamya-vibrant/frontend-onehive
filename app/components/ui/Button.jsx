import React from "react";
import Icon from "./Icon";

const Button = ({
  title = "Button",
  onClick,
  type = "blue",        // blue | orange | green | dark
  icon,                 // optional icon
  iconSize = 20,
  iconPosition = "left", // "left" | "right"
  className = "",
  disabled = false,
  loading = false,
}) => {
  // Background color based on type
  let bgColor = "";

  if (type === "blue") {
    bgColor = "bg-[#0288D1] hover:bg-[#0273B0]";
  } else if (type === "orange") {
    bgColor = "bg-[#F37021] hover:bg-[#D65E1C]";
  } else if (type === "green") {
    bgColor = "bg-[#2E7D32] hover:bg-[#25682A]";
  } else if (type === "dark") {
    bgColor = "bg-[#212121] hover:bg-[#1A1A1A]";
  } else {
    bgColor = "bg-[#0288D1] hover:bg-[#0273B0]";
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        flex items-center justify-center gap-2
        text-white font-medium
        px-5 py-2.5 rounded-full
        transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        w-fit cursor-pointer
        ${bgColor}
        ${className}
      `}
    >
      {/* LEFT ICON */}
      {icon && !loading && iconPosition === "left" && (
        <Icon
          name={icon}
          size={iconSize}
          // className="opacity-90"
        />
      )}

      {/* TITLE OR LOADING TEXT */}
      {loading ? "Please wait..." : title}

      {/* RIGHT ICON */}
      {icon && !loading && iconPosition === "right" && (
        <Icon
          name={icon}
          size={iconSize}
          // className="opacity-90"
        />
      )}
    </button>
  );
};

export default Button;

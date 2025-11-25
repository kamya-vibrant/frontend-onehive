import React from "react";

const CheckBox = ({
  text = "Validation text",
  checked = false,
  onChange = () => {},
  state = "default", // success | error | default
  className = "",
  labelColor = "#A7A9AC",
}) => {
  // Colors based on state
  const colors = {
    success: "#2E7D32",
    error: "#FF0000",
    default: "#0288D1",
  };

  const color = colors[state] || colors.default;

  return (
    <button
      onClick={() => onChange(!checked)}
      className={`flex items-center gap-2 mb-1 cursor-pointer ${className}`}
    >
      {/* Checkbox square */}
      <div
        className={`w-4 h-4 rounded-sm border`}
        style={{
          borderColor: color,
          backgroundColor: checked ? color : "#FFFFFF",
        }}
      ></div>

      {/* Text with dynamic color */}
      <p
        className="text-sm"
        style={{ color: labelColor || color }}
      >
        {text}
      </p>
    </button>
  );
};

export default CheckBox;

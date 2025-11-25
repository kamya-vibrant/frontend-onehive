import React from "react";

export default function ReactIcon({
  icon: Icon,
  size = 24,
  defaultColor = "text-gray-700",   // default icon color
  className = "",
  wrapperClass = "",
  onClick = () => {},
}) {
  return (
    <span
      className={wrapperClass}
      onClick={onClick}
      style={{ cursor: onClick ? "pointer" : "default" }}
    >
      <Icon
        size={size}
        className={`${defaultColor} ${className}`}
      />
    </span>
  );
}

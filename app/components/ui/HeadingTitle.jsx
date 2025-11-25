import React from "react";
import Icon from "./Icon";

const HeadingTitle = ({
  title = "Heading Title",
  subtitle = null,
  type = "default", // orange | green | blue
  icon = null,
  iconSize = 20,
  textSize = "text-2xl",     // <--- NEW
  className = "",
}) => {
  const colors = {
    orange: "#F37021",
    green: "#2E7D32",
    blue: "#0288D1",
    default : "#425166"
  };

  const color = colors[type] || colors.orange;

  const hexToRgba = (hex, opacity = 0.1) => {
    const r = parseInt(hex.substr(1, 2), 16);
    const g = parseInt(hex.substr(3, 2), 16);
    const b = parseInt(hex.substr(5, 2), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {icon && (
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center"
          style={{ backgroundColor: hexToRgba(color, 0.05) }}
        >
          <Icon name={icon} size={iconSize} />
        </div>
      )}

      <div className="flex flex-col">
        <h2
          className={`${textSize} font-semibold`}
          style={{ color }}
        >
          {title}
        </h2>
        {subtitle && (
          <p className=" text-gray-500 mt-1">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default HeadingTitle;

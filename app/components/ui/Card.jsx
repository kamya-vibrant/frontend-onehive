import React from "react";

const Card = ({
  children,
  className = "",
  padding = "p-4", 
}) => {
  return (
    <div
      className={`
        bg-white
        rounded-3xl 
        border border-gray-200 
        ${padding} 
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;

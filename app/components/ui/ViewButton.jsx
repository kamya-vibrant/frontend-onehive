import React from "react";
import Icon from "./Icon";

const ViewButton = ({ title = "View", onClick, className = "", size = 16 }) => {
  return (
    <button
      onClick={onClick}
      className={`
        w-fit
        flex items-center gap-2
        bg-[#2E7D32]/10 text-[#2E7D32]
        font-medium
        text-sm
        px-3 py-1
        rounded-full
        hover:bg-[#2E7D32]
        hover:text-white
        transition-all duration-300 ease-in-out
        ${className}
        group
      `}
    >
      <span>{title}</span>
      <Icon
        name="material-symbols:visibility"
        size={size}
        className="text-[#2E7D32] group-hover:text-white transition-all duration-300"
      />
    </button>
  );
};

export default ViewButton;

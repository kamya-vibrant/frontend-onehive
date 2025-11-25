import React from "react";
import Icon from "./Icon";

const EditButton = ({ title = "Edit", onClick, className = "", size = 16 }) => {
  return (
    <button
      onClick={onClick}
      className={`
        w-fit
        flex items-center gap-2
        bg-[#F37021]/10 text-[#F37021]
        font-medium
        text-sm
        px-3 py-1
        rounded-full
        hover:bg-[#F37021]
        hover:text-white
        transition-all duration-300 ease-in-out
        ${className}
        group
      `}
    >
      <span>{title}</span>
      <Icon
        name="material-symbols:edit"
        size={size}
        className="text-[#F37021] group-hover:text-white transition-all duration-300"
      />
    </button>
  );
};

export default EditButton;

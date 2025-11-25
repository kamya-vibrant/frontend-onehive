import React from "react";
import Icon from "./Icon";

const DeleteButton = ({
  title = "Delete",
  onClick,
  className = "",
  size = 16,
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        w-fit
        flex items-center gap-2
        bg-[#425166]/10 text-[#425166]
        font-medium
        text-sm
        px-3 py-1
        rounded-full
        hover:bg-[#425166]
        hover:text-white
        transition-all duration-300 ease-in-out
        ${className}
        group
      `}
    >
      <span>{title}</span>
      <Icon
        name="material-symbols:delete"
        size={size}
        className="text-[#425166] group-hover:text-white transition-all duration-300"
      />
    </button>
  );
};

export default DeleteButton;

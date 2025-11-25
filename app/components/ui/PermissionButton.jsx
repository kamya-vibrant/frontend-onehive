import React from "react";
import Icon from "./Icon";

const PermissionButton = ({
  title = "Permissions",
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
        bg-[#0288D1]/10 text-[#0288D1]
        font-medium
        text-sm
        px-3 py-1
        rounded-full
        hover:bg-[#0288D1]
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
        className="text-[#0288D1] group-hover:text-white transition-all duration-300"
      />
    </button>
  );
};

export default PermissionButton;

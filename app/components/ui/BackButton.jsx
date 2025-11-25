import React from "react";
import Icon from "./Icon";

const BackButton = ({
  onClick,
  className = "",
  icon = "/assets/icons/left-arrow.svg",
}) => {
  return (
    <button
      onClick={onClick}
      className={`w-10 h-10 border group border-[#2E7D32] hover:bg-[#2E7D32] hover:text-white rounded-full flex items-center justify-center  transition-all duration-300 ease-in-out cursor-pointer ${className}`}
    >
      <Icon name='ep:back' size={28} className="text-[#2E7D32] group-hover:text-white" />
    </button>
  );
};

export default BackButton;

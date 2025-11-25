import React from "react";

const KeyValue = ({
  label = "Label:",
  value = "Value",
  className = "",
  labelClass = "",
  valueClass = "",
}) => {
  return (
    <div className={`flex flex-col gap-0 ${className}`}>
      
      {/* Label */}
      <p className={`text-sm text-[#717182] ${labelClass}`}>
        {label}
      </p>

      {/* Value */}
      <p className={`text-lg font-medium text-[#212B37] ${valueClass}`}>
        {value}
      </p>

    </div>
  );
};

export default KeyValue;

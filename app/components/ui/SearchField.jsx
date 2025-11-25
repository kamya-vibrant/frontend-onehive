import React from "react";
import Icon from "./Icon";

const SearchField = ({
  placeholder = "Search here...",
  value,
  onChange,
  className = "",
}) => {
  return (
    <div className={`relative`}>
      <Icon
        name="pajamas:search-sm"
        size={22}
        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#2E7D32]"
      />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`pl-12 pr-4 py-2 bg-white rounded-lg focus:outline-none w-full max-w-[400px] min-w-[200px] text-gray-600 text-md ${className}`}
      />
    </div>
  );
};

export default SearchField;
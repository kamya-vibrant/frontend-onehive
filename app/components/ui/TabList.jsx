import React from "react";

const TabList = ({ tabs = [], activeTab, onChange }) => {
  return (
    <div className="flex items-center gap-2 bg-[#E1E8EB]/60 p-2 rounded-full w-fit">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`
            px-5 py-3 rounded-full text-sm font-medium transition-all cursor-pointer
            ${
              activeTab === tab
                ? "bg-[#F9FAFB] text-[#434B5B]"
                : "text-[#434B5B]"
            }
          `}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default TabList;

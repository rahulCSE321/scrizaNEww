import React from "react";

const EndSection = ({ content1, content2 }) => {
  return (
    <div className="mt-8 p-6 bg-gradient-to-r from-[#02154F]/30 to-[#FE344C]/30 rounded-xl">
      <p className="text-gray-700 text-[16px] leading-relaxed">{content1}</p>
      <p className="text-gray-700 text-[16px] mt-4 leading-relaxed">
        {content2}
      </p>
    </div>
  );
};

export default EndSection;

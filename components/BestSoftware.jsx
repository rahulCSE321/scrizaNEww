import React from "react";
import EndSection from "./EndSection";

const BestSoftware = ({
  title,
  subTitle,
  bestFeatures = [],
  endContent,
  keyFeatures,
  needEndSection = false,
  content1,
  content2,
}) => {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{title}</h2>
      <p className="text-gray-700 text-[16px] leading-relaxed mb-8">
        {subTitle}
      </p>

      <h3 className="text-2xl font-bold text-gray-900 mb-6">{keyFeatures}</h3>

      <div className="grid md:grid-cols-2 gap-8">
        {bestFeatures.map((feature, index) => (
          <div key={index} className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#FE344C] to-[#02154F] flex items-center justify-center text-white">
                {feature.icon}
              </div>
              <h3 className="text-[18px] font-semibold text-gray-900">
                {feature.title}
              </h3>
            </div>
            <p className="text-gray-600 text-[16px] leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
      <p className="text-gray-700 text-[16px] leading-relaxed mt-8">
        {endContent}
      </p>
      {needEndSection === true && (
        <EndSection content1={content1} content2={content2} />
      )}
    </div>
  );
};

export default BestSoftware;

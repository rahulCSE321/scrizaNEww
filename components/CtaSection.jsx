import { Send } from "lucide-react";
import React from "react";
import { Button } from "./ui/button";

const CtaSection = ({ content1, content2, content3, content4 }) => {
  return (
    <div className="bg-gradient-to-r from-[#02154F] to-[#FE344C] rounded-2xl p-8 text-white">
      <h2 className="text-2xl font-bold mb-4">{content1}</h2>
      <p className="text-[16px] text-white/90 mb-2">{content2}</p>
      <p className="text-[16px] text-white/80 mb-6">{content3}</p>
      <p className="text-white/90 mb-6 text-[16px]">{content4}</p>
      <Button
        size="lg"
        className="bg-white text-[#02154F] hover:bg-white/90"
        onClick={() =>
          document
            .getElementById("demo-section")
            ?.scrollIntoView({ behavior: "smooth" })
        }
      >
        Enquiry Now
        <Send className="ml-2 h-5 w-5" />
      </Button>
    </div>
  );
};

export default CtaSection;

"use client";

import { memo } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Target, Eye } from "lucide-react";

// Static config outside component (best practice)
const CARDS = [
  {
    title: "Our Mission",
    description:
      "Our mission at Scriza is to create great software that helps people to do better and faster with impact.",
    icon: Target,
    iconBg: "bg-[#02154F]/10",
    iconColor: "text-[#02154F]",
    titleColor: "text-[#02154F]",
  },
  {
    title: "Our Vision",
    description:
      "At Scriza Software, we believe that every business has the potential to be successful. Our vision is to help you make it happen with software…",
    icon: Eye,
    iconBg: "bg-[#FE344C]/10",
    iconColor: "text-[#FE344C]",
    titleColor: "text-[#FE344C]",
  },
];

const MissionVisionSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          {CARDS.map(({ title, description, icon: Icon, iconBg, iconColor, titleColor }) => (
            <Card
              key={title}
              className="group hover:shadow-xl transition-all duration-300 border-0 bg-white"
            >
              <CardHeader className="text-center pb-6">
                <div
                  className={`w-16 h-16 rounded-full ${iconBg} flex items-center justify-center mx-auto mb-4`}
                >
                  <Icon className={`h-8 w-8 ${iconColor}`} />
                </div>

                <CardTitle className={`text-2xl font-bold ${titleColor}`}>
                  {title}
                </CardTitle>
              </CardHeader>

              <CardContent className="text-center">
                <CardDescription className="text-gray-600 text-[16px] leading-relaxed">
                  {description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(MissionVisionSection);

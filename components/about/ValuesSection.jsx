"use client";

import { memo } from "react";
import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Users,
  Star,
  TrendingUp,
  Lightbulb,
  Heart,
} from "lucide-react";

// ✅ Static data OUTSIDE component (best for performance)
const VALUES = [
  {
    title: "Collaboration",
    description: "We believe in the power of purposeful collaboration.",
    icon: <Users className="h-8 w-8" />,
    color: "bg-gradient-to-br from-[#FE344C] to-[#38857A]",
  },
  {
    title: "Embracing Uniqueness",
    description: "We believe in the importance of being different.",
    icon: <Star className="h-8 w-8" />,
    color: "bg-gradient-to-br from-[#FE344C] to-[#38857A]",
  },
  {
    title: "Growth Mindset",
    description:
      "We believe in being open to change and growth—and knowing that those things are not always easy or fun.",
    icon: <TrendingUp className="h-8 w-8" />,
    color: "bg-gradient-to-br from-[#FE344C] to-[#38857A]",
  },
  {
    title: "We Challenge Our Potential",
    description:
      "We're not afraid to try new things because that's how you grow as a company—and as individuals!",
    icon: <Lightbulb className="h-8 w-8" />,
    color: "bg-gradient-to-br from-[#FE344C] to-[#38857A]",
  },
  {
    title: "Customer Centricity",
    description: "And lastly… we believe in YOU!",
    icon: <Heart className="h-8 w-8" />,
    color: "bg-gradient-to-br from-[#FE344C] to-[#38857A]",
  },
];

const ValuesSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-4xl font-bold text-gray-900 mb-4">
            Our Values
          </h2>
          <p className="text-[16px] text-gray-600">
            Our values define who we are.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {VALUES.map((value) => (
            <Card
              key={value.title}
              className="group hover:shadow-xl transition-all duration-300 border-0 bg-white overflow-hidden"
            >
              <div className={`h-2 ${value.color}`} />

              <CardContent className="p-8 text-center">
                <div
                  className={`w-16 h-16 rounded-full ${value.color} flex items-center justify-center mx-auto mb-6`}
                >
                  <div className="text-white">{value.icon}</div>
                </div>

                <CardTitle className="text-xl mb-4 text-gray-900">
                  {value.title}
                </CardTitle>

                <CardDescription className="text-gray-600 leading-relaxed">
                  {value.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(ValuesSection);

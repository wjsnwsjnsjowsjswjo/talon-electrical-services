import React from "react";
import { cn } from "../../lib/utils";
import {
  IconBolt,
  IconPlugConnected,
  IconHomeBolt,
  IconBulb,
  IconClipboardCheck,
  IconShieldCheck,
  IconBuildingSkyscraper,
  IconAlarm,
} from "@tabler/icons-react";

export function FeaturesSectionWithHoverEffects() {
  const features = [
    {
      title: "EV Charger Installation",
      description:
        "Certified OZEV installers for home and commercial electric vehicle charging points.",
      icon: <IconPlugConnected />,
    },
    {
      title: "Full & Partial Rewires",
      description:
        "Comprehensive rewiring services for older properties to ensure safety and compliance.",
      icon: <IconHomeBolt />,
    },
    {
      title: "Consumer Unit Upgrades",
      description:
        "Modern RCD-protected fuse boards to protect your home from electrical faults.",
      icon: <IconBolt />,
    },
    {
      title: "Smart Lighting Solutions",
      description: "Energy-efficient LED and smart lighting design for modern living spaces.",
      icon: <IconBulb />,
    },
    {
      title: "EICR Testing",
      description: "Professional electrical installation condition reports for landlords and homeowners.",
      icon: <IconClipboardCheck />,
    },
    {
      title: "Security Lighting",
      description: "Advanced outdoor lighting and security systems to keep your property safe.",
      icon: <IconShieldCheck />,
    },
    {
      title: "Commercial Services",
      description:
        "Tailored electrical solutions for businesses, offices, and retail spaces.",
      icon: <IconBuildingSkyscraper />,
    },
    {
      title: "Emergency Callouts",
      description: "Rapid response electrical repairs when you need them most, across the East Midlands.",
      icon: <IconAlarm />,
    },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative z-10 py-10 max-w-7xl mx-auto">
      {features.map((feature, index) => (
        <Feature 
          key={feature.title} 
          title={feature.title}
          description={feature.description}
          icon={feature.icon}
          index={index} 
        />
      ))}
    </div>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
  key?: string;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col lg:border-r py-10 relative group/feature dark:border-neutral-800",
        (index === 0 || index === 4) && "lg:border-l dark:border-neutral-800",
        index < 4 && "lg:border-b dark:border-neutral-800"
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      <div className="mb-4 relative z-10 px-10 text-neutral-600 dark:text-neutral-400">
        {icon}
      </div>
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 dark:bg-neutral-700 group-hover/feature:bg-amber-500 transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-800 dark:text-neutral-100">
          {title}
        </span>
      </div>
      <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-xs relative z-10 px-10">
        {description}
      </p>
    </div>
  );
};

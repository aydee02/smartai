import React from 'react';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  iconColor: string;
  title: string;
  isSelected: boolean;
  onClick: () => void;
}

export function FeatureCard({ icon: Icon, iconColor, title, isSelected, onClick }: FeatureCardProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full p-6 rounded-[20px] transition-all hover:shadow-xl ${
        isSelected
          ? 'bg-white shadow-lg ring-2 ring-[#6d28d9] ring-offset-2'
          : 'bg-white/60 backdrop-blur-sm shadow-md hover:bg-white'
      }`}
      aria-pressed={isSelected}
    >
      <div className={`w-12 h-12 rounded-xl ${iconColor} flex items-center justify-center mb-4`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <p className="text-gray-800">{title}</p>
    </button>
  );
}

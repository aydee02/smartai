import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ActionCardProps {
  icon: LucideIcon;
  iconColor: string;
  title: string;
  onClick: () => void;
}

export function ActionCard({ icon: Icon, iconColor, title, onClick }: ActionCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full p-6 rounded-[20px] bg-white shadow-md hover:shadow-xl transition-all text-left group"
    >
      <div className={`w-12 h-12 rounded-xl ${iconColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <p className="text-gray-800">{title}</p>
    </button>
  );
}

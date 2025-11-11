import React from "react";

interface FeatureCardProps {
  icon: React.ReactNode;
  titulo: string;
  descripcion: string;
}

export const FeatureCard = ({ icon, titulo, descripcion }: FeatureCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-8 text-left hover:shadow-md transition h-60">
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="text-lg font-bold mb-2">{titulo}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{descripcion}</p>
    </div>
  );
};

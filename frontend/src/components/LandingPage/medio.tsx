import { Button } from "./button";
import { FeatureCard } from "./featureCard";
import { Palette, Code2, Smartphone, Zap, Globe, Users } from "lucide-react";

interface MedioProps {
  onLoginClick?: () => void;
}

export const Medio = ({ onLoginClick }: MedioProps) => {
  return (
    <section className="text-center bg-[#d9dff5] py-20 px-8">
      <h1 className="text-5xl font-Poppins font-bold mb-6">
        Crea páginas web increíbles sin código
      </h1>

      <p className="font-Inter text-gray-500 max-w-3xl mx-auto text-xl mb-8">
        Una plataforma visual tipo Canva para diseñar y crear sitios web profesionales. 
        Arrastra, suelta y personaliza todo lo que necesites.
      </p>

      <div className="flex justify-center gap-4 mb-16">
        <Button    onClick={onLoginClick} text="Comenzar Gratis" variant="primary" />
        <Button onClick={onLoginClick} text="Iniciar Sesión" variant="secondary" />
      </div>

      <h2 className="text-3xl font-Poppins font-bold mb-12 pt-26">
        ¿Por qué elegir WebBuilder?
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto font-Inter">
        <FeatureCard icon={<Palette className="text-blue-500 w-10 h-10" />} titulo="Editor Visual" descripcion="Diseña con herramientas intuitivas tipo Canva." />
        <FeatureCard icon={<Code2 className="text-green-500 w-10 h-10" />} titulo="Sin Código" descripcion="No necesitas saber programar. Nuestro editor visual te permite crear páginas profesionales fácilmente." />
        <FeatureCard icon={<Smartphone className="text-purple-500 w-10 h-10" />} titulo="Responsive" descripcion="Todas las páginas se adaptan automáticamente a móviles, tablets y computadoras." />
        <FeatureCard icon={<Zap className="text-yellow-500 w-10 h-10" />} titulo="Rápido y Fácil" descripcion="Crea tu página en minutos. Plantillas prediseñadas y elementos listos para usar." />
        <FeatureCard icon={<Users className="text-pink-500 w-10 h-10" />} titulo="Para Todos" descripcion="Perfecto para emprendedores, pequeños negocios, freelancers y creativos." />
        <FeatureCard icon={<Globe className="text-red-500 w-10 h-10" />} titulo="Publica Fácilmente" descripcion="Despliega tu página con un clic. Dominio personalizado y hosting incluido." />
      </div>
    </section>
  );
};

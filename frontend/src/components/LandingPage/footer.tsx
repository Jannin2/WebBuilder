import { Button } from "./button";
interface FooterProps {
  onLoginClick?: () => void;
}
export const Footer = ({onLoginClick}: FooterProps) => {
  return (
    <footer className="bg-black text-white w-full text-center">
      <div className="max-w-7xl mx-auto px-8 py-12 flex flex-col items-center">
        <h1 className="text-3xl font-Poppins font-bold mb-4">¿Listo para crear tu página?</h1>
        <p className="font-Inter text-gray-400 max-w-2xl mb-8">
          Únete a miles de usuarios que ya están creando páginas increíbles
        </p>
        <Button onClick={onLoginClick}  text="Crear mi primera página" variant="secondary" />
      </div>
    </footer>
  );
};

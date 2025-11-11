import { Button } from "./button";

interface HeaderProps {
  onLoginClick?: () => void;
}

export const Header = ({ onLoginClick }: HeaderProps) => {
  return (
    <header className="bg-white border-b border-gray-200 w-full">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-8 py-4">
        <h1 className="text-2xl font-bold text-[#0B0B24]">WebBuilder</h1>
        <Button onClick={onLoginClick} text="Iniciar Sesión" variant="primary" />

      </div>
    </header>
  );
};

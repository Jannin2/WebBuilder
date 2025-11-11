import type { ReactNode } from "react";

interface DashboardButtonProps {
  text?: string;
  icon?: ReactNode;
  variant?: "primary" | "secondary" | "neutral" | "danger";
  onClick?: () => void;
}

export const DashboardButton = ({
  text,
  icon,
  variant = "neutral",
  onClick,
}: DashboardButtonProps) => {
  const styles =
    variant === "primary"
      ? "bg-[#0B0B24] text-white hover:bg-[#1a1a40]"
      : variant === "secondary"
      ? "bg-gray-100 hover:bg-gray-200 text-gray-800"
      : variant === "danger"
      ? "bg-red-100 text-red-600 hover:bg-red-200"
      : "bg-transparent text-gray-700 hover:text-[#0B0B24]";

  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition ${styles}`}
    >
      {icon && <span>{icon}</span>}
      {text}
    </button>
  );
};

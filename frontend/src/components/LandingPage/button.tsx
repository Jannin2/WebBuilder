interface ButtonProps {
  text: string;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
}

export const Button = ({
  text,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) => {
  const baseStyles =
    "px-6 py-2 rounded-lg font-medium transition duration-200 font-Inter";

  const variants = {
    primary: "bg-[#0B0B24] text-white hover:bg-[#111133]",
    secondary:
      "bg-white text-[#0B0B24] border border-gray-200 hover:bg-gray-100",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {text}
    </button>
  );
};

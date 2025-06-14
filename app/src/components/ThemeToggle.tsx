import { useTheme } from "@/context/ThemeContext";
import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  variant?: "default" | "ghost" | "outline";
  size?: "default" | "sm" | "lg";
  className?: string;
}

export default function ThemeToggle({
  variant = "ghost",
  size = "sm",
  className = "",
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant={variant}
      size={size}
      onClick={toggleTheme}
      className={`transition-colors ${className}`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      data-oid="_c0tnht"
    >
      {theme === "light" ? (
        <Moon className="h-3.5 w-3.5" data-oid="ev_j33b" />
      ) : (
        <Sun className="h-3.5 w-3.5" data-oid="1g0iam2" />
      )}
      <span className="sr-only" data-oid="mz_w-on">
        Toggle theme
      </span>
    </Button>
  );
}

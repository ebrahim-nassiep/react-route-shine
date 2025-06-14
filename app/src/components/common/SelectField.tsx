import { Label } from "@/components/ui/label";

interface Option {
  value: string;
  label: string;
}

interface SelectFieldProps {
  name: string;
  label: string;
  value: string;
  onChange: (name: string, value: string) => void;
  options: readonly Option[];
  required?: boolean;
  placeholder?: string;
  className?: string;
}

export default function SelectField({
  name,
  label,
  value,
  onChange,
  options,
  required = false,
  placeholder = "Select an option",
  className = "",
}: SelectFieldProps) {
  return (
    <div className={`space-y-2 ${className}`} data-oid="eolym-q">
      <Label
        htmlFor={name}
        className="text-sm font-medium text-slate-700 dark:text-gray-300"
        data-oid="2cx7phm"
      >
        {label}{" "}
        {required && (
          <span className="text-red-500" data-oid="ljji_12">
            *
          </span>
        )}
      </Label>
      <select
        id={name}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        required={required}
        className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-transparent shadow-sm"
        data-oid="dqzq_a0"
      >
        <option value="" data-oid="9qhnwrm">
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value} data-oid="cwv7yu0">
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

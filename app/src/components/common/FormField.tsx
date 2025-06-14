import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FormFieldProps {
  name: string;
  label: string;
  type: string;
  value: string;
  onChange: (name: string, value: string) => void;
  required?: boolean;
  placeholder?: string;
  className?: string;
}

export default function FormField({
  name,
  label,
  type,
  value,
  onChange,
  required = false,
  placeholder,
  className = "",
}: FormFieldProps) {
  return (
    <div className={`space-y-2 ${className}`} data-oid="b36.s9g">
      <Label
        htmlFor={name}
        className="text-sm font-medium text-slate-700 dark:text-gray-300"
        data-oid="ract_ip"
      >
        {label}{" "}
        {required && (
          <span className="text-red-500" data-oid="1.4g6t6">
            *
          </span>
        )}
      </Label>
      <Input
        id={name}
        type={type}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        required={required}
        data-oid="v_okk68"
      />
    </div>
  );
}

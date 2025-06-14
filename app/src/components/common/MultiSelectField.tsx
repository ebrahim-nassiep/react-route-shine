import { useState, useRef, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { X, ChevronDown, Check } from "lucide-react";

interface Option {
  value: string;
  label: string;
}

interface MultiSelectFieldProps {
  name: string;
  label: string;
  value: string[];
  onChange: (name: string, value: string[]) => void;
  options: readonly Option[];
  required?: boolean;
  placeholder?: string;
  className?: string;
}

export default function MultiSelectField({
  name,
  label,
  value,
  onChange,
  options,
  required = false,
  placeholder = "Select options",
  className = "",
}: MultiSelectFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleOptionToggle = (optionValue: string) => {
    const newValue = value.includes(optionValue)
      ? value.filter((v) => v !== optionValue)
      : [...value, optionValue];
    onChange(name, newValue);
  };

  const handleRemoveOption = (optionValue: string) => {
    const newValue = value.filter((v) => v !== optionValue);
    onChange(name, newValue);
  };

  const getSelectedLabels = () => {
    return value.map((v) => options.find((opt) => opt.value === v)?.label || v);
  };

  return (
    <div
      className={`space-y-2 ${className}`}
      ref={dropdownRef}
      data-oid="j3kf0v_"
    >
      <Label
        htmlFor={name}
        className="text-sm font-medium text-slate-700 dark:text-gray-300"
        data-oid="6owif_8"
      >
        {label}{" "}
        {required && (
          <span className="text-red-500" data-oid="l3w92l6">
            *
          </span>
        )}
      </Label>

      {/* Selected items display */}
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2" data-oid="u43zlm3">
          {getSelectedLabels().map((label, index) => (
            <span
              key={value[index]}
              className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 text-xs rounded-md"
              data-oid="j.ammur"
            >
              {label}
              <button
                type="button"
                onClick={() => handleRemoveOption(value[index])}
                className="hover:bg-blue-200 dark:hover:bg-blue-800/50 rounded-full p-0.5"
                data-oid="to_mv.a"
              >
                <X className="h-3 w-3" data-oid="_39xgtt" />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Dropdown trigger */}
      <div className="relative" data-oid="ne5iyh9">
        <Button
          type="button"
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full justify-between text-left font-normal h-8"
          data-oid="cpp7wpj"
        >
          <span
            className="text-slate-600 dark:text-gray-400"
            data-oid="dc3vodr"
          >
            {value.length === 0 ? placeholder : `${value.length} selected`}
          </span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
            data-oid="z.9tdsx"
          />
        </Button>

        {/* Dropdown menu */}
        {isOpen && (
          <div
            className="absolute z-50 w-full mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md shadow-lg max-h-60 overflow-auto"
            data-oid="q6oe67o"
          >
            {options.map((option) => (
              <div
                key={option.value}
                className="flex items-center px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                onClick={() => handleOptionToggle(option.value)}
                data-oid="syfzqbw"
              >
                <div
                  className="flex items-center justify-center w-4 h-4 mr-3"
                  data-oid="_3hz_og"
                >
                  {value.includes(option.value) && (
                    <Check
                      className="h-3 w-3 text-blue-600 dark:text-blue-400"
                      data-oid="8nzgoyc"
                    />
                  )}
                </div>
                <span
                  className="text-sm text-slate-900 dark:text-white"
                  data-oid="h0g:c4_"
                >
                  {option.label}
                </span>
              </div>
            ))}
            {options.length === 0 && (
              <div
                className="px-3 py-2 text-sm text-slate-500 dark:text-gray-400"
                data-oid=".4-eqi_"
              >
                No options available
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

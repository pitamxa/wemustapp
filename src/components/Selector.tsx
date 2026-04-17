import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "../lib/utils";

export interface SelectorOption {
  value: string;
  label: string;
  disabled?: boolean;
  description?: string;
}

type SelectorSize = "sm" | "default" | "lg";
type SelectorVariant = "default" | "error" | "success";

interface SelectorProps {
  options: SelectorOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  loading?: boolean;
  error?: boolean;
  success?: boolean;
  variant?: SelectorVariant;
  size?: SelectorSize;
  helperText?: string;
  label?: string;
  required?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "h-8 text-sm",
  default: "h-10",
  lg: "h-12",
};

export function Selector({
  options,
  value,
  onValueChange,
  placeholder = "请选择...",
  disabled = false,
  loading = false,
  error = false,
  success = false,
  variant = "default",
  size = "default",
  helperText,
  label,
  required = false,
  className,
}: SelectorProps) {
  const getVariant = () => {
    if (error || variant === "error") return "error";
    if (success || variant === "success") return "success";
    return "default";
  };

  const currentVariant = getVariant();

  const triggerClassName = cn(
    sizeClasses[size],
    {
      "border-red-500 focus:ring-red-500": currentVariant === "error",
      "border-green-500 focus:ring-green-500": currentVariant === "success",
      "opacity-60 cursor-not-allowed": disabled && !loading,
    },
    className
  );

  const isDisabled = disabled || loading;

  return (
    <div className="w-full space-y-2">
      {label && (
        <label className="block text-sm text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        <Select value={value} onValueChange={onValueChange} disabled={isDisabled}>
          <SelectTrigger className={triggerClassName}>
            <div className="flex items-center gap-2 flex-1">
              {loading && <Loader2 className="h-4 w-4 animate-spin text-gray-500" />}
              <SelectValue placeholder={placeholder} />
            </div>
            {!loading && currentVariant === "error" && (
              <AlertCircle className="h-4 w-4 text-red-500 absolute right-8" />
            )}
            {!loading && currentVariant === "success" && (
              <CheckCircle2 className="h-4 w-4 text-green-500 absolute right-8" />
            )}
          </SelectTrigger>
          <SelectContent>
            {options.length === 0 ? (
              <div className="py-6 text-center text-sm text-gray-500">
                暂无选项
              </div>
            ) : (
              options.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                >
                  <div className="flex flex-col">
                    <span>{option.label}</span>
                    {option.description && (
                      <span className="text-xs text-gray-500">
                        {option.description}
                      </span>
                    )}
                  </div>
                </SelectItem>
              ))
            )}
          </SelectContent>
        </Select>
      </div>

      {helperText && (
        <p
          className={cn("text-sm", {
            "text-red-500": currentVariant === "error",
            "text-green-500": currentVariant === "success",
            "text-gray-500": currentVariant === "default",
          })}
        >
          {helperText}
        </p>
      )}
    </div>
  );
}
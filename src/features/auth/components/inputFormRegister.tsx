// components/ui/FormInput.tsx
import React from "react";

interface FormInputProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
}

export function FormInput({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
  disabled = false,
}: FormInputProps) {
  return (
    <div className="space-y-1">
      <label
        htmlFor={name}
        className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-1"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className="w-full bg-card border border-border p-3 rounded-lg text-foreground outline-none focus:ring-2 focus:ring-primary transition-all disabled:opacity-50"
      />
    </div>
  );
}
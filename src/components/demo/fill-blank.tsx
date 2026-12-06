"use client";

import { useCallback, useId } from "react";

type FillBlankProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
  error?: boolean;
  autoFocusField?: boolean;
  className?: string;
};

export function FillBlank({
  label,
  value,
  onChange,
  placeholder,
  maxLength,
  error,
  autoFocusField,
  className,
}: FillBlankProps) {
  const inputId = useId().replace(/:/g, "-");
  const widthCh = Math.max(value.length, placeholder?.length ?? 0, 8) + 1;

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.value);
    },
    [onChange],
  );

  return (
    <span
      className={cn("inline-block", className)}
      style={{ width: `${widthCh}ch` }}
    >
      <label className="sr-only" htmlFor={`blank-${inputId}`}>
        {label}
      </label>
      <input
        id={`blank-${inputId}`}
        type="text"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        maxLength={maxLength}
        autoFocus={autoFocusField}
        data-autofocus={autoFocusField ? "true" : undefined}
        aria-label={label}
        aria-invalid={error ? "true" : "false"}
        className={cn(
          "inline-block bg-transparent border-b-2 border-transparent px-0 py-0.5 text-[#111827] font-sans text-[22px] leading-[2.4] transition-all duration-150 focus-visible:outline-none focus-visible:border-[#2563eb] focus-visible:border-b-2 focus-visible:ring-0 focus-visible:border-[2px]",
          error ? "border-red-600" : "border-[#e5e7eb]",
          className,
        )}
      />
    </span>
  );
}

function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

"use client";

import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";

const UNDERLINE = "#9ca3af";
const UNDERLINE_FOCUS = "#2563eb";
const UNDERLINE_ERROR = "#ef4444";

// Forced with !important so global input styles (steps form, globals.css) can't win
const RESET_STYLES: Record<string, string> = {
  "font-family": "inherit",
  "font-size": "inherit",
  "font-weight": "inherit",
  "font-style": "inherit",
  "line-height": "inherit",
  "letter-spacing": "inherit",
  color: "#2563eb",
  "caret-color": "#2563eb",
  background: "transparent",
  "background-image": "none",
  border: "0",
  "border-radius": "0",
  "box-shadow": "none",
  outline: "none",
  padding: "0",
  margin: "0",
  appearance: "none",
  "-webkit-appearance": "none",
  "min-width": "0",
  width: "100%",
  height: "100%",
  "border-bottom-width": "2px",
  "border-bottom-style": "solid",
};

type FillBlankProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  maxLength: number;
  error?: string;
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
  const id = useId();
  const errorId = `${id}-error`;
  const inputRef = useRef<HTMLInputElement>(null);

  const setUnderline = (color: string) => {
    inputRef.current?.style.setProperty("border-bottom-color", color, "important");
  };

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    for (const [prop, val] of Object.entries(RESET_STYLES)) {
      el.style.setProperty(prop, val, "important");
    }
  }, []);

  useEffect(() => {
    setUnderline(error ? UNDERLINE_ERROR : UNDERLINE);
  }, [error]);

  return (
    <span
      className={cn("relative inline-grid max-w-full align-baseline", className)}
    >
      <label htmlFor={id} className="sr-only">
        {label}
      </label>

      {/* hidden copy of the text: sets the blank's width to match the answer */}
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1 min-w-0 w-full placeholder:text-[#c4c9d2] placeholder:font-normal"
      >
        {value || placeholder}
      </span>

      <input
        ref={inputRef}
        id={id}
        type="text"
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setUnderline(UNDERLINE_FOCUS)}
        onBlur={() => setUnderline(error ? UNDERLINE_ERROR : UNDERLINE)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        data-autofocus={autoFocusField || undefined}
        autoComplete="off"
        spellCheck={false}
        className="col-start-1 row-start-1 placeholder:text-[#c4c9d2] placeholder:font-normal"
      />

      {error && (
        <span
          id={errorId}
          className="absolute left-0 top-full mt-1 font-sans text-[12px] text-red-600"
        >
          {error}
        </span>
      )}
    </span>
  );
}

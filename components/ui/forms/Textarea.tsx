"use client";

import { useId } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

export interface TextareaProps {
  label?: string;
  placeholder?: string;
  rows?: number;
  register?: UseFormRegisterReturn;
  error?: string;
  disabled?: boolean;
  id?: string;
}

const BASE_TEXTAREA_STYLES =
  "w-full resize-y rounded-lg border bg-white px-3 py-2 text-base sm:text-sm text-black placeholder:text-neutral-400 transition-colors duration-150 motion-reduce:transition-none focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:opacity-50";

export function Textarea({
  label,
  placeholder,
  rows = 3,
  register,
  error,
  disabled = false,
  id,
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? register?.name ?? generatedId;
  const errorId = `${textareaId}-error`;

  const stateStyles = error
    ? "border-black ring-1 ring-black focus:border-black focus:ring-black/20"
    : "border-neutral-300 focus:border-black focus:ring-black/10";

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label htmlFor={textareaId} className="text-sm font-medium text-black">
          {label}
        </label>
      )}

      <textarea
        id={textareaId}
        rows={rows}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${BASE_TEXTAREA_STYLES} ${stateStyles}`}
        {...register}
      />

      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-black">
          {error}
        </p>
      )}
    </div>
  );
}

export default Textarea;

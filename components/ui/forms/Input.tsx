"use client";

import { useId, type ChangeEvent, type HTMLInputTypeAttribute } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

export interface InputProps {
  label?: string;
  placeholder?: string;
  type?: HTMLInputTypeAttribute;
  register?: UseFormRegisterReturn;
  value?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
  id?: string;
}

const BASE_INPUT_STYLES =
  "min-h-10 w-full rounded-lg border bg-white px-3 py-2 text-base sm:text-sm text-black placeholder:text-neutral-400 transition-colors duration-150 motion-reduce:transition-none focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:opacity-50";

export function Input({
  label,
  placeholder,
  type = "text",
  register,
  value,
  onChange,
  error,
  disabled = false,
  id,
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? register?.name ?? generatedId;
  const errorId = `${inputId}-error`;

  const stateStyles = error
    ? "border-black ring-1 ring-black focus:border-black focus:ring-black/20"
    : "border-neutral-300 focus:border-black focus:ring-black/10";

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-black">
          {label}
        </label>
      )}

      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${BASE_INPUT_STYLES} ${stateStyles}`}
        value={value}
        onChange={onChange}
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

export default Input;

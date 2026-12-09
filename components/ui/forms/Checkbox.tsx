"use client";

import { useId, type ChangeEvent } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

export interface CheckboxProps {
  label: string;
  register?: UseFormRegisterReturn;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
}

export function Checkbox({
  label,
  register,
  checked,
  onChange,
  disabled = false,
  id,
}: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? register?.name ?? generatedId;

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange?.(event.target.checked);
  }

  return (
    <label
      htmlFor={inputId}
      className={`inline-flex items-center gap-2.5 select-none ${
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      }`}
    >
      <div className="relative flex size-5 shrink-0 items-center justify-center">
        <input
          id={inputId}
          type="checkbox"
          disabled={disabled}
          checked={checked}
          onChange={onChange ? handleChange : undefined}
          className="peer sr-only"
          {...register}
        />
        <div className="size-full rounded-md border-2 border-neutral-300 bg-white transition-colors duration-150 motion-reduce:transition-none peer-checked:border-[#000000] peer-focus-visible:ring-2 peer-focus-visible:ring-black peer-focus-visible:ring-offset-2" />
        <div className="pointer-events-none absolute size-2.5 scale-0 rounded-sm bg-[#000000] transition-transform duration-150 motion-reduce:transition-none peer-checked:scale-100" />
      </div>

      <span className="text-sm font-medium text-black">{label}</span>
    </label>
  );
}

export default Checkbox;

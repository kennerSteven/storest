"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import { Button } from "@/components/ui/forms/Button";

export interface ImageUploadProps {
  label?: string;
  helperText?: string;
  accept?: string;
  maxSizeMB?: number;
  defaultPreviewUrl?: string;
  onChange?: (file: File | null) => void;
  error?: string;
  disabled?: boolean;
  id?: string;
}

function UploadIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-8 text-neutral-500"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </svg>
  );
}

export function ImageUpload({
  label,
  helperText,
  accept = "image/*",
  maxSizeMB,
  defaultPreviewUrl,
  onChange,
  error,
  disabled = false,
  id,
}: ImageUploadProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const inputRef = useRef<HTMLInputElement>(null);

  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  const previewUrl = objectUrl ?? defaultPreviewUrl ?? null;
  const displayedError = error ?? localError ?? undefined;

  useEffect(() => {
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [objectUrl]);

  function handleFile(file: File | null) {
    setLocalError(null);

    if (!file) {
      setObjectUrl(null);
      onChange?.(null);
      return;
    }

    if (!file.type.startsWith("image/")) {
      setLocalError("El archivo seleccionado debe ser una imagen.");
      return;
    }

    if (maxSizeMB && file.size > maxSizeMB * 1024 * 1024) {
      setLocalError(`La imagen no debe superar los ${maxSizeMB} MB.`);
      return;
    }

    const nextUrl = URL.createObjectURL(file);
    setObjectUrl(nextUrl);
    onChange?.(file);
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    handleFile(file);
  }

  function handleRemove() {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
    setLocalError(null);
    setObjectUrl(null);
    onChange?.(null);
  }

  function openPicker() {
    if (!disabled) {
      inputRef.current?.click();
    }
  }

  const borderStyles = displayedError
    ? "border-black ring-1 ring-black"
    : "border-neutral-300 bg-white hover:border-black";

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-black">
          {label}
        </label>
      )}

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        disabled={disabled}
        onChange={handleInputChange}
        aria-invalid={Boolean(displayedError)}
        aria-describedby={displayedError ? errorId : undefined}
        className="hidden"
      />

      <div
        className={`relative overflow-hidden rounded-xl border border-dashed transition-colors duration-150 motion-reduce:transition-none ${borderStyles} ${
          disabled ? "cursor-not-allowed opacity-50" : ""
        }`}
      >
        {previewUrl ? (
          <div className="flex flex-col gap-3 p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt={label ?? "Vista previa de imagen"}
              className="h-48 w-full rounded-lg object-cover border border-neutral-200"
            />
            <div className="flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                label="Cambiar"
                disabled={disabled}
                onClick={openPicker}
              />
              <Button
                type="button"
                variant="hypertext"
                label="Quitar"
                disabled={disabled}
                onClick={handleRemove}
              />
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={disabled}
            onClick={openPicker}
            className="flex min-h-40 w-full cursor-pointer flex-col items-center justify-center gap-2 p-6 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-inset disabled:cursor-not-allowed"
          >
            <UploadIcon />
            <span className="text-sm font-medium text-black">
              Haz clic para seleccionar una imagen
            </span>
            {helperText && (
              <span className="text-xs text-neutral-500">{helperText}</span>
            )}
          </button>
        )}
      </div>

      {displayedError && (
        <p id={errorId} role="alert" className="text-xs font-medium text-black">
          {displayedError}
        </p>
      )}
    </div>
  );
}

export default ImageUpload;

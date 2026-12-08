import type { MouseEvent, ReactNode } from "react";

export type ButtonVariant = "normal" | "outline" | "hypertext";

export type IconPosition = "left" | "right";

interface BaseButtonProps {
  label: string;
  variant?: ButtonVariant;
  icon?: ReactNode;
  iconPosition?: IconPosition;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  id?: string;
  name?: string;
  ariaLabel?: string;
}

type SubmitButtonProps = BaseButtonProps & {
  type: "submit";
  onClick?: never;
};

type NonSubmitButtonProps = BaseButtonProps & {
  type?: "button" | "reset";
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
};

export type ButtonProps = SubmitButtonProps | NonSubmitButtonProps;

const BASE_STYLES =
  "inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg text-sm font-medium whitespace-nowrap select-none cursor-pointer transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-40";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  normal:
    "border border-[#000000] bg-[#000000] px-4 py-2 text-[#ffffff] hover:bg-[#262626] active:bg-[#171717]",
  outline:
    "border border-black bg-white px-4 py-2 text-black hover:bg-neutral-100 active:bg-neutral-200",
  hypertext:
    "border border-transparent bg-transparent px-1 py-1 text-black underline-offset-4 hover:underline hover:text-neutral-700 active:text-neutral-900",
};

export function Button(props: ButtonProps) {
  const {
    label,
    variant = "normal",
    icon,
    iconPosition = "left",
    disabled = false,
    fullWidth = false,
    className = "",
    id,
    name,
    ariaLabel,
  } = props;

  const buttonType = props.type ?? "button";
  const handleClick = props.type === "submit" ? undefined : props.onClick;

  const classes = [
    BASE_STYLES,
    VARIANT_STYLES[variant],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const iconElement = icon ? (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center [&>svg]:size-4"
    >
      {icon}
    </span>
  ) : null;

  return (
    <button
      id={id}
      name={name}
      type={buttonType}
      disabled={disabled}
      onClick={handleClick}
      aria-label={ariaLabel}
      className={classes}
    >
      {iconPosition === "left" && iconElement}
      <span>{label}</span>
      {iconPosition === "right" && iconElement}
    </button>
  );
}

export default Button;

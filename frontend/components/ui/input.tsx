"use client";

import { forwardRef, InputHTMLAttributes, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

function cn(...classes: string[]) {
  return twMerge(clsx(classes));
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      icon,
      className,
      type = "text",
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);

    const inputType =
      type === "password"
        ? showPassword
          ? "text"
          : "password"
        : type;

    return (
      <div className="w-full space-y-2">

        {label && (
          <label className="block text-sm font-semibold text-green-300">
            {label}
          </label>
        )}

        <div
          className="
          relative
          flex
          items-center
          rounded-xl
          border-2
          border-zinc-700
          bg-zinc-900
          transition-all
          duration-300
          hover:border-green-500
          focus-within:border-green-400
          focus-within:shadow-[0_0_20px_rgba(34,197,94,.35)]
          "
        >
          {icon && (
            <div className="pl-4 text-green-400">
              {icon}
            </div>
          )}

          <input
            ref={ref}
            type={inputType}
            className={cn(
              `
              w-full
              bg-transparent
              px-4
              py-3
              text-white
              placeholder:text-zinc-500
              outline-none
              `,
              className || ""
            )}
            {...props}
          />

          {type === "password" && (
            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="
              mr-4
              text-zinc-400
              hover:text-green-400
              transition
              "
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>
          )}
        </div>

        {error && (
          <p className="text-sm text-red-400">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
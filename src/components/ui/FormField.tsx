"use client";

import { ComponentPropsWithoutRef, useId } from "react";

type FormFieldBaseProps = {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
};

type InputFieldProps = FormFieldBaseProps &
  ComponentPropsWithoutRef<"input"> & {
    as?: "input";
  };

type TextareaFieldProps = FormFieldBaseProps &
  ComponentPropsWithoutRef<"textarea"> & {
    as: "textarea";
  };

type SelectFieldProps = FormFieldBaseProps &
  ComponentPropsWithoutRef<"select"> & {
    as: "select";
    options: { value: string; label: string }[];
  };

type FormFieldProps = InputFieldProps | TextareaFieldProps | SelectFieldProps;

const fieldClasses =
  "w-full rounded-brand border border-black/15 bg-white font-body text-sm text-black placeholder:text-black/35 focus:outline-none focus:ring-2 focus:ring-[#DB5E81]/35 focus:border-[#DB5E81] transition-all duration-200 shadow-soft";

export default function FormField(props: FormFieldProps) {
  const id = useId();
  const { label, error, hint, required, as = "input", ...rest } = props;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-display font-semibold text-black/80"
      >
        {label}
        {required && (
          <span className="text-[#DB5E81] ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {as === "textarea" ? (
        <textarea
          id={id}
          className={`${fieldClasses} px-3.5 py-3 resize-y min-h-28 ${error ? "border-red-400 focus:ring-red-300 focus:border-red-400" : ""}`}
          {...(rest as ComponentPropsWithoutRef<"textarea">)}
        />
      ) : as === "select" ? (
        <select
          id={id}
          className={`${fieldClasses} px-3.5 h-11 ${error ? "border-red-400 focus:ring-red-300 focus:border-red-400" : ""}`}
          {...(rest as ComponentPropsWithoutRef<"select">)}
        >
          {(props as SelectFieldProps).options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          className={`${fieldClasses} px-3.5 h-11 ${error ? "border-red-400 focus:ring-red-300 focus:border-red-400" : ""}`}
          {...(rest as ComponentPropsWithoutRef<"input">)}
        />
      )}

      {hint && !error && (
        <p className="text-xs text-black/45 font-body">{hint}</p>
      )}
      {error && (
        <p className="text-xs text-red-500 font-body" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

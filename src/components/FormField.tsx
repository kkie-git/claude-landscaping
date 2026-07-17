import type { ReactNode } from "react";

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}

export default function FormField({ id, label, error, required, children }: FormFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-forest-900">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-earth-600">
            *
          </span>
        )}
        {!required && <span className="ml-1 font-normal text-forest-500">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={errorId} role="alert" className="text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

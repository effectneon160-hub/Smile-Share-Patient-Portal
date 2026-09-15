import React from 'react';
import { twMerge } from 'tailwind-merge';
import { AlertCircleIcon, CheckIcon } from 'lucide-react';

interface FieldProps {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}

export function Field({ label, htmlFor, hint, error, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="block text-sm font-medium text-ink-700">
        {label}
      </label>
      {children}
      {error ?
      <p className="flex items-start gap-1.5 text-[13px] text-rose-600">
          <AlertCircleIcon className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p> :
      hint ?
      <p className="text-[13px] text-ink-400">{hint}</p> :
      null}
    </div>);

}

const control =
'w-full rounded-xl border bg-white px-4 text-[15px] text-ink-800 placeholder:text-ink-300 transition-[border-color,box-shadow] duration-150 ease-premium focus:outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-50';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
  valid?: boolean;
}

export function Input({ invalid, valid, className, ...rest }: InputProps) {
  return (
    <div className="relative">
      <input
        className={twMerge(
          control,
          'h-[52px]',
          invalid ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-50' : 'border-ink-200',
          valid && 'pr-11',
          className
        )}
        aria-invalid={invalid || undefined}
        {...rest} />
      
      {valid && !invalid &&
      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-mint-500">
          <CheckIcon className="h-4 w-4" aria-hidden="true" />
        </span>
      }
    </div>);

}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export function Textarea({ invalid, className, ...rest }: TextareaProps) {
  return (
    <textarea
      className={twMerge(
        control,
        'py-3.5 leading-relaxed',
        invalid ? 'border-rose-500' : 'border-ink-200',
        className
      )}
      aria-invalid={invalid || undefined}
      {...rest} />);


}

interface CheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: React.ReactNode;
}

export function Checkbox({ id, checked, onChange, children }: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={twMerge(
        'flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-[border-color,background-color] duration-150 ease-premium',
        checked ? 'border-mint-300 bg-mint-50' : 'border-ink-200 bg-white hover:border-ink-300'
      )}>
      
      <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="peer h-5 w-5 appearance-none rounded-[6px] border border-ink-300 bg-white transition-colors duration-150 ease-premium checked:border-mint-500 checked:bg-mint-500" />
        
        <CheckIcon
          className="pointer-events-none absolute h-3.5 w-3.5 scale-75 text-white opacity-0 transition-[opacity,transform] duration-150 ease-premium peer-checked:scale-100 peer-checked:opacity-100"
          aria-hidden="true" />
        
      </span>
      <span className="text-[15px] leading-snug text-ink-700">{children}</span>
    </label>);

}
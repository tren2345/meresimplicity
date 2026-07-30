'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface BaseProps {
  label: string;
  required?: boolean;
  error?: string;
  delay?: number;
}

export const RevealWrapper = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
    className="flex flex-col gap-1.5"
  >
    {children}
  </motion.div>
);

const Label = ({ label, required }: { label: string, required?: boolean }) => (
  <label className="text-sm font-medium text-gray-900 flex items-center">
    {label}
    {required && <span className="text-red-500 ml-1">*</span>}
  </label>
);

const ErrorMsg = ({ error }: { error?: string }) => (
  error ? <span className="text-xs text-red-500 mt-1">{error}</span> : null
);

interface FormInputProps extends BaseProps, React.InputHTMLAttributes<HTMLInputElement> {}

export const FormInput = ({ label, required, error, delay, ...props }: FormInputProps) => (
  <RevealWrapper delay={delay}>
    <Label label={label} required={required} />
    <input
      {...props}
      className={`w-full px-4 py-2.5 bg-white border ${error ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200 placeholder:text-gray-400 text-gray-900 ${props.className || ''}`}
    />
    <ErrorMsg error={error} />
  </RevealWrapper>
);

interface FormSelectProps extends BaseProps, React.SelectHTMLAttributes<HTMLSelectElement> {
  options: { value: string, label: string }[];
}

export const FormSelect = ({ label, required, error, delay, options, ...props }: FormSelectProps) => (
  <RevealWrapper delay={delay}>
    <Label label={label} required={required} />
    <select
      {...props}
      className={`w-full px-4 py-2.5 bg-white border ${error ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200 text-gray-900 appearance-none ${props.className || ''}`}
      style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: `right 0.5rem center`, backgroundRepeat: `no-repeat`, backgroundSize: `1.5em 1.5em`, paddingRight: `2.5rem` }}
    >
      <option value="" disabled hidden>Select an option</option>
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
    <ErrorMsg error={error} />
  </RevealWrapper>
);

interface FormSwitchProps extends BaseProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const FormSwitch = ({ label, required, error, delay, checked, onChange }: FormSwitchProps) => (
  <RevealWrapper delay={delay}>
    <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
      <Label label={label} required={required} />
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 ${checked ? 'bg-black' : 'bg-gray-200'}`}
      >
        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
      </button>
    </div>
    <ErrorMsg error={error} />
  </RevealWrapper>
);

interface FormMultiSelectProps extends BaseProps {
  options: { value: string, label: string }[];
  selected: string[];
  onChange: (selected: string[]) => void;
}

export const FormMultiSelect = ({ label, required, error, delay, options, selected, onChange }: FormMultiSelectProps) => {
  const toggle = (val: string) => {
    if (selected.includes(val)) {
      onChange(selected.filter(v => v !== val));
    } else {
      onChange([...selected, val]);
    }
  };

  return (
    <RevealWrapper delay={delay}>
      <Label label={label} required={required} />
      <div className="flex flex-wrap gap-2 mt-1">
        {options.map(opt => {
          const isSelected = selected.includes(opt.value);
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => toggle(opt.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${isSelected ? 'bg-black text-white border border-black shadow-md' : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}
            >
              {isSelected && <Check size={14} />}
              {opt.label}
            </button>
          );
        })}
      </div>
      <ErrorMsg error={error} />
    </RevealWrapper>
  );
};

interface FormTextAreaProps extends BaseProps, React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const FormTextArea = ({ label, required, error, delay, ...props }: FormTextAreaProps) => (
  <RevealWrapper delay={delay}>
    <Label label={label} required={required} />
    <textarea
      {...props}
      className={`w-full px-4 py-2.5 bg-white border ${error ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-200 placeholder:text-gray-400 text-gray-900 min-h-[100px] resize-y ${props.className || ''}`}
    />
    <ErrorMsg error={error} />
  </RevealWrapper>
);

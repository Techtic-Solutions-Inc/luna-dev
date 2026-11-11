import styled from 'styled-components';
import type { InputHTMLAttributes, ButtonHTMLAttributes, LabelHTMLAttributes } from 'react';

export const FieldLabel = styled.label<LabelHTMLAttributes<HTMLLabelElement>>`
  display: block;
  margin-bottom: var(--spacing-padding-8);
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-secondary);
`;

export const TextField = styled.input`
  width: 100%;
  padding: var(--spacing-padding-12) var(--spacing-padding-16);
  border-radius: var(--radius-radius-10000);
  border: 1px solid var(--color-color-130);
  background: color-mix(in srgb, var(--color-color-16) 80%, transparent);
  color: var(--color-secondary);
  font-family: var(--font-body);
  font-size: 16px;

  &::placeholder {
    color: var(--color-color-131);
  }

  &:focus-visible {
    outline: 2px solid var(--accent-token);
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  &[aria-invalid='true'] {
    border-color: var(--color-border);
  }
`;

export const PrimaryButton = styled.button<ButtonHTMLAttributes<HTMLButtonElement>>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: var(--spacing-padding-10) var(--spacing-padding-32);
  border: none;
  border-radius: var(--radius-radius-10000);
  background: var(--accent-token);
  color: var(--color-text-primary);
  font-family: var(--font-body);
  font-size: 18px;
  cursor: pointer;
  transition: opacity 0.15s ease;

  &:hover:not(:disabled) {
    opacity: 0.9;
  }

  &:focus-visible {
    outline: 2px solid var(--color-secondary);
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

export const CheckboxField = styled.input.attrs({ type: 'checkbox' })`
  width: 18px;
  height: 18px;
  accent-color: var(--accent-token);
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--accent-token);
    outline-offset: 2px;
  }
`;

export const FieldError = styled.span.attrs({ role: 'alert' })`
  display: block;
  margin-top: var(--spacing-padding-4);
  color: var(--color-border);
  font-size: 14px;
`;

export type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  id: string;
};

export function LabeledTextField({ label, error, id, ...props }: TextFieldProps) {
  return (
    <div>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <TextField
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
    </div>
  );
}

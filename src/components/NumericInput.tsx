import React, { useEffect, useRef, useState } from 'react';

export interface NumericInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue'> {
  value?: number | string;
}

function toDisplayString(val: number | string | undefined): string {
  if (val === undefined || val === null) return '';
  const str = String(val);
  return str === 'NaN' ? '' : str;
}

function sanitizeNumericDraft(raw: string, allowNegative: boolean): string {
  let cleaned = raw.replace(allowNegative ? /[^0-9.-]/g : /[^0-9.]/g, '');
  if (allowNegative) {
    const hasLeadingMinus = cleaned.startsWith('-');
    cleaned = cleaned.replace(/-/g, '');
    if (hasLeadingMinus) cleaned = '-' + cleaned;
  }
  const dotIdx = cleaned.indexOf('.');
  if (dotIdx !== -1) {
    cleaned = cleaned.slice(0, dotIdx + 1) + cleaned.slice(dotIdx + 1).replace(/\./g, '');
  }
  // Strip redundant leading zeros before digits (e.g. "05" -> "5", "00.5" -> "0.5", "-05" -> "-5")
  // while preserving "0", "0.", "0.5", "-0", "-0.5".
  cleaned = cleaned.replace(/^(-?)0+(?=\d)/, '$1');
  return cleaned;
}

export function NumericInput({
  value,
  min,
  max: _max,
  step: _step,
  inputMode = 'decimal',
  onChange,
  onFocus,
  onBlur,
  ...rest
}: NumericInputProps) {
  const [draft, setDraft] = useState<string>(() => toDisplayString(value));
  const focusedRef = useRef(false);
  const justEmittedRef = useRef(false);
  const prevValueRef = useRef(value);

  const allowNegative = min === undefined || Number(min) < 0;

  useEffect(() => {
    const valueChanged = prevValueRef.current !== value;
    prevValueRef.current = value;
    if (justEmittedRef.current) {
      justEmittedRef.current = false;
      return;
    }
    if (valueChanged || !focusedRef.current) {
      setDraft(toDisplayString(value));
    }
  });

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    focusedRef.current = true;
    onFocus?.(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    focusedRef.current = false;
    justEmittedRef.current = false;
    setDraft(toDisplayString(value));
    onBlur?.(e);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = sanitizeNumericDraft(e.target.value, allowNegative);
    if (cleaned === draft && e.target.value !== cleaned) {
      e.target.value = draft;
      return;
    }
    setDraft(cleaned);
    justEmittedRef.current = true;
    if (e.target.value !== cleaned) {
      e.target.value = cleaned;
    }
    onChange?.(e);
  };

  return (
    <input
      {...rest}
      type="text"
      inputMode={inputMode}
      value={draft}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onChange={handleChange}
    />
  );
}

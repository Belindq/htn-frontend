/**
 * Input Component
 * 
 * A reusable text input component with label, error states, and various types.
 * 
 * Controlled Component Concept:
 * - React controls the input's value via state
 * - User types → onChange fires → updates state → re-renders with new value
 * - This gives React full control over the input
 * 
 * Props:
 * - label: Text label above the input
 * - error: Error message to display (also adds error styling)
 * - ...rest: All standard input attributes (type, placeholder, value, onChange, etc.)
 */

import { InputHTMLAttributes } from 'react';
import styles from './Input.module.css';

// ===== Types =====

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

// ===== Component =====

export function Input({
    label,
    error,
    className = '',
    id,
    ...rest
}: InputProps) {
    // Generate a unique ID if not provided (for label-input association)
    // Math.random() is fine for client-side IDs (not for database IDs!)
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    // Combine classes based on state
    const inputClasses = [
        styles.input,
        error ? styles.inputError : '',  // Add error class if error exists
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={styles.container}>
            {/* Label (if provided) */}
            {label && (
                <label htmlFor={inputId} className={styles.label}>
                    {label}
                </label>
            )}

            {/* Input field */}
            <input
                id={inputId}
                className={inputClasses}
                {...rest}  // Spread all other props (type, value, onChange, etc.)
            />

            {/* Error message (if exists) */}
            {error && (
                <span className={styles.error} role="alert">
                    {error}
                </span>
            )}
        </div>
    );
}

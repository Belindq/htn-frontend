/**
 * Button Component
 * 
 * A reusable button component with multiple variants and sizes.
 * 
 * Props Explained:
 * - variant: Changes the button's appearance (primary, secondary, ghost)
 * - size: Changes the button's size (sm, md, lg)
 * - children: The content inside the button (text, icons, etc.)
 * - ...rest: All other HTML button attributes (onClick, disabled, type, etc.)
 * 
 * The "...rest" pattern is called "prop spreading" - it passes all remaining
 * props to the underlying HTML button element.
 */

import { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

// ===== Types =====

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

// Extends ButtonHTMLAttributes to inherit all standard button props
// (onClick, disabled, type, etc.)
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    children: ReactNode;
}

// ===== Component =====

export function Button({
    variant = 'primary',  // Default variant
    size = 'md',          // Default size
    children,
    className = '',       // Allow additional custom classes
    ...rest               // Capture all other props (onClick, disabled, etc.)
}: ButtonProps) {
    // Combine multiple CSS classes
    // Example result: "Button_button__abc123 Button_primary__def456 Button_md__ghi789"
    const buttonClasses = [
        styles.button,           // Base button styles
        styles[variant],         // Variant styles (primary, secondary, ghost)
        styles[size],            // Size styles (sm, md, lg)
        className,               // Any custom classes passed in
    ]
        .filter(Boolean)         // Remove empty strings
        .join(' ');              // Join with spaces

    return (
        <button
            className={buttonClasses}
            {...rest}  // Spread remaining props (onClick, disabled, type, etc.)
        >
            {children}
        </button>
    );
}
